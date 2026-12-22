"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { layoutFor } from "@/lib/globe/layout";
import { renderSphere, type Texture } from "@/lib/globe/sphere";
import { createGlobeGl, type GlobeGl } from "@/lib/globe/webgl";
import { circlePath, EARTH_RADIUS_KM, easeInOutCubic, greatCirclePath, interpolateCentre, project, type Centre } from "@/lib/globe/projection";
import { arcHeight, BURST_MS, easeSpark, flightMs, pointOnPath, projectRaised } from "@/lib/globe/journey";
import { PLACE_RADIUS_KM } from "@/lib/i18n/formatPlace";
import type { GlobePlace } from "@/lib/globe/events";

type Props = {
  /** `title` is what a mouse reads when it rests on a pin; everything else about it is in the strip. */
  places: Array<GlobePlace & { title?: string }>;
  /** Index into `places` that must sit in the centre of the disc; -1 when nothing is being pointed at. */
  activeIndex: number;
  /**
   * How many legs of the road to draw, when that is not the same as `activeIndex`: an event with no
   * place leaves the globe where it was, and the road it travelled should stay drawn behind it.
   */
  trailTo?: number;
  onSelect?: (index: number) => void;
  /** Change this to ask the globe to turn back to the active place after a hand-turn. */
  recenterKey?: number;
  /** The reader has turned the active place away from the middle, so nothing there should beat. */
  offCentre?: boolean;
  /** Called when the reader drags the active place away from the centre, and when it comes back. */
  onOffCentreChange?: (offCentre: boolean) => void;
  /** Label for assistive technology; the canvas itself carries no information. */
  ariaLabel?: string;
  className?: string;
  /** Called when a hand takes hold of the globe, so that anything moving by itself can stop. */
  onGrab?: () => void;
};

/**
 * NASA's Blue Marble Next Generation, July 2004: land, shaded topography and, unlike the plain
 * Blue Marble, the ocean floor, so deep water reads dark and shelves pale. 2048 x 1024; 176 KB as WebP, 262 KB as JPEG.
 * Source: https://eoimages.gsfc.nasa.gov/images/imagerecords/73000/73751/world.topo.bathy.200407.3x5400x2700.jpg
 * NASA Earth science imagery is not copyrighted and carries no usage restriction; NASA asks only
 * to be credited, which the honesty dialog does. See doc/decisions.md ADR-024.
 */
const EARTH_TEXTURE = ["/globe/earth-2048.webp", "/globe/earth-2048.jpg"] as const;
/**
 * The same photograph at 4096 x 2048, so the upgrade only sharpens and never changes what
 * the Earth looks like. Fetched after the small one is already on screen, and only where it will
 * actually be seen: a 2048-wide map supplies about a thousand pixels across the hemisphere we can
 * see, so anything wider than that is being stretched. On the graphics card it costs about 43 MB
 * with its mipmaps, which is why small and frugal devices keep the small one.
 */
/* WebP first, JPEG behind it: the same photograph a third lighter (176 KB and 587 KB), with the
   original left in place for anything that cannot decode WebP. */
const EARTH_TEXTURE_HIGH = ["/globe/earth-4096.webp", "/globe/earth-4096.jpg"] as const;
const HEMISPHERE_PIXELS_2048 = 1024;
/**
 * Fallback only, for a browser without WebGL2: fraction of full resolution to draw at while the
 * globe is turning. On the processor every pixel of the disc costs an arcsine and an arctangent,
 * so a moving globe is drawn smaller and scaled up, and settles at full resolution on the last
 * frame. The graphics card draws every frame in full.
 */
const MOVING_QUALITY = 0.55;
/** Whether this screen would actually show the difference, on a device that can afford it. */
function wantsSharperEarth(width: number, height: number, dpr: number): boolean {
  if (width === 0) return false;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return false;
  if ((nav.deviceMemory ?? 8) < 4) return false;
  const layout = layoutFor(width, height);
  const diameter = 2 * Math.min(width, height) * layout.radiusScale * dpr;
  return diameter > HEMISPHERE_PIXELS_2048;
}

/** Stars per million pixels of stage. Enough to read as a sky, few enough to stay quiet. */
const STAR_DENSITY = 420;
/** The sky is painted taller than the stage by this much, so that tilting the globe can slide it. */
const SKY_SLACK = 0.24;

/** Fetch and decode a photograph; null if it never arrives. */
function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/** The first source that decodes, so a newer format can be offered with an older one behind it. */
async function loadFirst(sources: readonly string[]): Promise<HTMLImageElement | null> {
  for (const src of sources) {
    const image = await loadImage(src);
    if (image) return image;
  }
  return null;
}

/** The raw pixels of a photograph, for the processor-side fallback renderer. */
function pixelsOf(img: HTMLImageElement): Texture | null {
  const store = document.createElement("canvas");
  store.width = img.naturalWidth;
  store.height = img.naturalHeight;
  const ctx = store.getContext("2d");
  if (!ctx) return null;
  ctx.drawImage(img, 0, 0);
  const pixels = ctx.getImageData(0, 0, store.width, store.height);
  return { data: pixels.data, width: store.width, height: store.height };
}

/**
 * A fixed field of stars for a given stage size. Deterministic, so it does not shimmer between
 * frames, and drawn once into an offscreen canvas that is then just blitted.
 */
function paintStars(width: number, height: number, colour: string): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  // A small deterministic generator: the same stage always gets the same sky.
  let seed = 0x9e3779b9;
  const random = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const count = Math.round((width * height * STAR_DENSITY) / 1_000_000);
  ctx.fillStyle = colour;
  for (let i = 0; i < count; i++) {
    const x = random() * width;
    const y = random() * height;
    // Most stars are dust and a few are bright: an even sky looks like noise.
    const magnitude = Math.pow(random(), 5);
    const r = 0.35 + random() * 0.4 + magnitude * 0.9;
    ctx.globalAlpha = 0.16 + random() * 0.4 + magnitude * 0.4;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  return canvas;
}

/** A soft round light, painted once and then stamped wherever something glows. */
function paintGlow(core: string, colour: string): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 96;
  canvas.height = 96;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const g = ctx.createRadialGradient(48, 48, 0, 48, 48, 48);
  g.addColorStop(0, core);
  g.addColorStop(0.18, colour);
  g.addColorStop(1, "transparent");
  ctx.fillStyle = g;
  ctx.globalAlpha = 0.45;
  ctx.fillRect(0, 0, 96, 96);
  ctx.globalAlpha = 1;
  const inner = ctx.createRadialGradient(48, 48, 0, 48, 48, 22);
  inner.addColorStop(0, core);
  inner.addColorStop(1, "transparent");
  ctx.fillStyle = inner;
  ctx.fillRect(0, 0, 96, 96);
  return canvas;
}

/** The spark on its way from the last discovery to this one (ADR-041). */
type Flight = { path: Array<[number, number]>; height: number; startedAt: number; duration: number };
/** How much of the way the tail of the spark covers. */
const TAIL = 0.34;
const EMBERS = 18;
/** Legs of the road that still glow behind us. Older ones stay as a trace: a hundred bright lines are a tangle. */
const WARM_LEGS = 9;

/** No uncertainty circle is ever drawn smaller than this; below it the reader cannot see there is one. */
const MIN_UNCERTAINTY_PX = 22;
/** How far the active place may drift from the centre before the card stops claiming to point at it. */
const OFF_CENTRE_PX = 40;

type Palette = {
  sphere: string;
  sphereEdge: string;
  halo: string;
  haloFar: string;
  star: string;
  accent: string;
  muted: string;
  marker: string;
  markerQuiet: string;
  markerOutline: string;
  trail: string;
  ember: string;
  unlit: string;
  spark: string;
};

function readPalette(el: HTMLElement): Palette {
  const s = getComputedStyle(el);
  const v = (name: string, fallback: string) => s.getPropertyValue(name).trim() || fallback;
  return {
    sphere: v("--globe-sphere", "#2a2721"),
    sphereEdge: v("--globe-sphere-edge", "#423d33"),
    halo: v("--globe-halo", "rgba(150, 180, 220, 0.10)"),
    haloFar: v("--globe-halo-far", "rgba(112, 162, 255, 0.1)"),
    star: v("--globe-star", "rgba(255, 253, 245, 0.85)"),
    accent: v("--accent", "#f6a06b"),
    muted: v("--text-muted", "#c0b6a5"),
    marker: v("--globe-marker", "#ff4436"),
    markerQuiet: v("--globe-marker-quiet", "#d8483f"),
    markerOutline: v("--globe-marker-outline", "rgba(0, 0, 0, 0.6)"),
    trail: v("--globe-trail", "rgba(255, 190, 130, 0.75)"),
    ember: v("--globe-ember", "#ffb765"),
    unlit: v("--globe-unlit", "rgba(214, 224, 245, 0.75)"),
    spark: v("--spark", "#ffd9a0"),
  };
}

/**
 * The globe. A photograph of the Earth that always turns the active event's place to the centre.
 *
 * Two canvases, one on top of the other. The lower one is WebGL2 and draws only the sphere
 * (lib/globe/webgl); the upper one is Canvas 2D and draws everything else: the sky, the road,
 * the pins, the uncertainty rings. Where WebGL2 is missing or its context is lost, the upper
 * canvas draws the sphere itself, one pixel at a time (lib/globe/sphere), and the page looks the
 * same, only slower to turn. The animation frame only runs while the camera is moving.
 *
 * Both canvases are aria-hidden: everything they show is also in the DOM around them (the card,
 * the place name, the buttons). A reader who cannot see them loses nothing.
 */
export function Globe({ places, activeIndex, trailTo, recenterKey = 0, offCentre = false, onSelect, onOffCentreChange, onGrab, ariaLabel, className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glCanvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0, dpr: 1 });
  const [hovered, setHovered] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  /** The place is in the middle and nothing is moving: time for its heartbeat. */
  const [settled, setSettled] = useState(false);

  const active = places[activeIndex];
  /** Null when nothing is being pointed at: an event with no single place has nowhere to aim. */
  const target: Centre | null = useMemo(
    () => (active ? { lng: active.lng, lat: active.lat } : null),
    [active],
  );
  /** How far along the road we are; held over an event with no place so the road does not vanish. */
  const road = trailTo ?? activeIndex;

  // The camera lives in a ref: it changes every frame and must not re-render React.
  const opening = target ?? { lng: 20, lat: 20 };
  const camera = useRef<{ from: Centre; to: Centre; startedAt: number; duration: number; current: Centre }>({
    from: opening, to: opening, startedAt: 0, duration: 0, current: opening,
  });
  const flightRef = useRef<Flight | null>(null);
  /** Where the spark last came down, which is where the next flight leaves from. */
  const landedRef = useRef<Centre | null>(null);
  const glowRef = useRef<{ ember: HTMLCanvasElement; spark: HTMLCanvasElement; marker: HTMLCanvasElement } | null>(null);
  const settledRef = useRef(false);
  const paletteRef = useRef<Palette | null>(null);
  /** Set while a finger or the mouse is turning the globe by hand. */
  const dragRef = useRef<{ pointerId: number; x: number; y: number; moved: number } | null>(null);
  const offCentreRef = useRef(false);
  /** Wakes the render loop. It stops itself when the globe settles, so a hand-turn must restart it. */
  const requestDrawRef = useRef<() => void>(() => {});
  /** Hands a freshly loaded photograph to whichever renderer is in use. */
  const adoptRef = useRef<(image: HTMLImageElement) => void>(() => {});
  /** The graphics card, when there is one to be had. Null means the fallback renderer. */
  const glRef = useRef<GlobeGl | null>(null);
  /** The latest photograph to arrive, so a restored WebGL context can be given it again. */
  const imageRef = useRef<HTMLImageElement | null>(null);
  /** The photograph as raw pixels, fallback only. Null until it has loaded; the globe draws plain until then. */
  const textureRef = useRef<Texture | null>(null);
  /** Reused between frames: allocating a megabyte of pixels sixty times a second is not free. */
  const sphereRef = useRef<{ canvas: HTMLCanvasElement; image: ImageData; size: number } | null>(null);
  const starsRef = useRef<{ canvas: HTMLCanvasElement; width: number; height: number } | null>(null);
  /** The sharper photograph is asked for at most once. */
  const upgradedRef = useRef(false);
  /** Great-circle points for every leg of the journey, worked out once per set of places. */
  const trailRef = useRef<{ places: GlobePlace[]; legs: Array<Array<[number, number]>> } | null>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const hitsRef = useRef<Array<{ index: number; x: number; y: number }>>([]);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height, dpr: Math.min(2, window.devicePixelRatio || 1) });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // The graphics card. Set up before the photograph is asked for, so the first frame with a
  // texture is already the fast path. A lost context falls back to the processor until it is
  // restored, and the page never notices either way.
  useEffect(() => {
    const el = glCanvasRef.current;
    if (!el) return;
    const adopt = (image: HTMLImageElement) => {
      const gl = glRef.current;
      if (gl && gl.setTexture(image)) textureRef.current = null;
      else textureRef.current = pixelsOf(image);
      sphereRef.current = null;
    };
    const start = () => {
      glRef.current = createGlobeGl(el);
      if (imageRef.current) adopt(imageRef.current);
      requestDrawRef.current();
    };
    const onLost = (event: Event) => {
      event.preventDefault();
      glRef.current = null;
      if (imageRef.current) adopt(imageRef.current);
      requestDrawRef.current();
    };
    el.addEventListener("webglcontextlost", onLost);
    el.addEventListener("webglcontextrestored", start);
    start();
    adoptRef.current = adopt;
    return () => {
      el.removeEventListener("webglcontextlost", onLost);
      el.removeEventListener("webglcontextrestored", start);
      glRef.current?.dispose();
      glRef.current = null;
      adoptRef.current = () => {};
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    // A failure needs no handling: the plain lit ball is already the answer, and the pins, the
    // card and every button keep working without the photograph.
    loadFirst(EARTH_TEXTURE).then((image) => {
      if (cancelled || !image || imageRef.current) return;
      imageRef.current = image;
      adoptRef.current(image);
      requestDrawRef.current();
    });
    return () => { cancelled = true; };
  }, []);

  // The sharper photograph, once the small one is already on screen and the screen warrants it.
  useEffect(() => {
    if (upgradedRef.current || !wantsSharperEarth(size.width, size.height, size.dpr)) return;
    upgradedRef.current = true;
    let cancelled = false;
    loadFirst(EARTH_TEXTURE_HIGH).then((image) => {
      if (cancelled || !image) return;
      imageRef.current = image;
      adoptRef.current(image);
      requestDrawRef.current();
    });
    return () => { cancelled = true; };
  }, [size]);

  // A new active event starts a turn. Readers who asked for less motion get the new view at once.
  useEffect(() => {
    // Nothing to aim at: the globe holds the view it has rather than swinging off to a made-up spot.
    if (!target) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cam = camera.current;
    const now = performance.now();
    const duration = reduced ? 0 : flightMs(cam.current, target);
    cam.from = cam.current;
    cam.to = target;
    // The spark leaves first and the camera goes after it.
    cam.startedAt = now + duration * 0.08;
    cam.duration = duration;
    const last = landedRef.current;
    landedRef.current = target;
    if (reduced) flightRef.current = null;
    else if (last && last !== target) {
      flightRef.current = {
        path: greatCirclePath(last.lng, last.lat, target.lng, target.lat, 96),
        height: arcHeight(last, target),
        startedAt: now,
        duration,
      };
    }
    // The loop stops itself once the globe settles, so every new aim has to wake it.
    requestDrawRef.current();
  }, [target, recenterKey]);

  useEffect(() => {
    let frame: number | null = null;

    const draw = () => {
    frame = null;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || size.width === 0) return;

    if (!paletteRef.current) paletteRef.current = readPalette(canvas);
    const palette = paletteRef.current;

    const cam = camera.current;
    const now = performance.now();
    const elapsed = Math.max(0, now - cam.startedAt);
    const t = cam.duration === 0 ? 1 : Math.min(1, elapsed / cam.duration);
    cam.current = interpolateCentre(cam.from, cam.to, easeInOutCubic(t));
    const centre = cam.current;

    // Where the spark is: `flown` runs 0 to 1 on the way, `burst` 0 to 1 once it has landed.
    const flight = flightRef.current;
    const flown = flight ? Math.min(1, (now - flight.startedAt) / flight.duration) : 1;
    const burst = flight ? Math.max(0, (now - flight.startedAt - flight.duration) / BURST_MS) : 1;
    if (flight && burst >= 1) flightRef.current = null;
    if (!glowRef.current) {
      glowRef.current = {
        ember: paintGlow("#fff1d6", palette.ember),
        spark: paintGlow("#ffffff", palette.spark),
        marker: paintGlow("#ffd2c4", palette.marker),
      };
    }
    const glows = glowRef.current;
    /** Adds light, as light does: over a dark ocean it glows, over a pale desert it does not smear. */
    const shine = (sprite: HTMLCanvasElement, x: number, y: number, size: number, alpha: number) => {
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = alpha;
      ctx.drawImage(sprite, x - size / 2, y - size / 2, size, size);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    const { width, height, dpr } = size;
    const layout = layoutFor(width, height);
    const cx = width * layout.focusX;
    const cy = height * layout.focusY;
    const radius = Math.min(width, height) * layout.radiusScale;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    // The sky. Repainted only when the stage changes size, and kept out of the disc: the sphere
    // may be on the canvas underneath this one, and stars do not shine through the Earth.
    let stars = starsRef.current;
    if (!stars || stars.width !== width || stars.height !== height) {
      stars = { canvas: paintStars(width, height * (1 + SKY_SLACK), palette.star), width, height };
      starsRef.current = stars;
    }
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, height);
    ctx.arc(cx, cy, radius, 0, Math.PI * 2, true);
    ctx.clip();
    // The sky turns with the camera. One turn of the globe is one width of sky, so it meets itself.
    const skyHeight = height * (1 + SKY_SLACK);
    const skyX = -((((centre.lng / 360) % 1) + 1) % 1) * width;
    const skyY = -height * SKY_SLACK * (0.5 - centre.lat / 180);
    ctx.drawImage(stars.canvas, skyX, skyY, width, skyHeight);
    ctx.drawImage(stars.canvas, skyX + width, skyY, width, skyHeight);
    ctx.restore();

    // The air, seen from outside: brightest against the limb on the side the light comes from, and
    // kept off the disc itself, which may be on the canvas underneath.
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, height);
    ctx.arc(cx, cy, radius - 0.5, 0, Math.PI * 2, true);
    ctx.clip();
    const airX = cx - radius * 0.035;
    const airY = cy - radius * 0.045;
    const glow = ctx.createRadialGradient(airX, airY, radius * 0.95, airX, airY, radius * 1.16);
    glow.addColorStop(0, palette.halo);
    glow.addColorStop(0.42, palette.haloFar);
    glow.addColorStop(1, "transparent");
    ctx.fillStyle = glow;
    ctx.fillRect(cx - radius * 1.3, cy - radius * 1.3, radius * 2.6, radius * 2.6);
    ctx.restore();

    const gl = glRef.current;
    const texture = textureRef.current;
    if (gl?.hasTexture()) {
      // The card draws the sphere on the canvas underneath, at full resolution every frame.
      gl.render({ centre, cx: cx * dpr, cy: cy * dpr, radius: radius * dpr, width: Math.round(width * dpr), height: Math.round(height * dpr) });
    } else if (texture) {
      // Fallback: drawn smaller while it turns and scaled up, full size once it settles.
      const moving = t < 1 || burst < 1 || dragRef.current !== null;
      const n = Math.max(16, Math.round(radius * 2 * (moving ? MOVING_QUALITY : 1)));
      let sphere = sphereRef.current;
      if (!sphere || sphere.size !== n) {
        const canvas2 = document.createElement("canvas");
        canvas2.width = n;
        canvas2.height = n;
        const sctx = canvas2.getContext("2d");
        if (!sctx) return;
        sphere = { canvas: canvas2, image: sctx.createImageData(n, n), size: n };
        sphereRef.current = sphere;
      }
      renderSphere(sphere.image.data, n, texture, centre, !moving);
      sphere.canvas.getContext("2d")?.putImageData(sphere.image, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(sphere.canvas, cx - radius, cy - radius, radius * 2, radius * 2);
    } else {
      // Until the photograph arrives: a lit ball, so the page never shows an empty hole.
      gl?.render({ centre, cx: 0, cy: 0, radius: 0, width: Math.round(width * dpr), height: Math.round(height * dpr) });
      const plain = ctx.createRadialGradient(cx - radius * 0.3, cy - radius * 0.3, radius * 0.1, cx, cy, radius);
      plain.addColorStop(0, palette.sphereEdge);
      plain.addColorStop(1, palette.sphere);
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = plain;
      ctx.fill();
    }

    // Pins, and the dashed ring that admits we only know the area (ADR-025).
    // The road travelled, from the first event to this one. It follows the active index rather
    // than where the reader has been, so a shared link shows the same road as a walk to it does,
    // and going back really does unwind it. Only the near side is drawn: the far side is behind
    // the Earth, which is exactly how a road around a sphere should read.
    if (road > 0) {
      let trail = trailRef.current;
      if (!trail || trail.places !== places) {
        const legs: Array<Array<[number, number]>> = [];
        for (let i = 1; i < places.length; i++) {
          legs.push(greatCirclePath(places[i - 1].lng, places[i - 1].lat, places[i].lng, places[i].lat, 40));
        }
        trail = { places, legs };
        trailRef.current = trail;
      }
      ctx.strokeStyle = palette.trail;
      ctx.lineCap = "round";
      for (let leg = 0; leg < road; leg++) {
        // Older legs are quieter, so the eye is drawn along the road to where it is standing.
        const warmth = Math.max(0, 1 - (road - 1 - leg) / WARM_LEGS);
        const arriving = leg === road - 1;
        ctx.globalAlpha = (0.1 + 0.9 * warmth) * (arriving ? flown : 1);
        ctx.lineWidth = 0.8 + 0.8 * warmth;
        ctx.beginPath();
        let started = false;
        for (const [lng, lat] of trail.legs[leg]) {
          const tp = project(lng, lat, centre, radius, cx, cy);
          if (!tp.visible) { started = false; continue; }
          if (started) ctx.lineTo(tp.x, tp.y); else { ctx.moveTo(tp.x, tp.y); started = true; }
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    const hits: Array<{ index: number; x: number; y: number }> = [];
    let activePlaceHidden = false;
    places.forEach((place, index) => {
      const p = project(place.lng, place.lat, centre, radius, cx, cy);
      if (!p.visible) {
        if (index === activeIndex) activePlaceHidden = true;
        return;
      }
      const isActive = index === activeIndex;
      // Everything that has happened by now is alight; the rest of the world is waiting (ADR-041).
      const lit = index <= road;
      const colour = isActive ? palette.marker : lit ? palette.ember : palette.unlit;
      const uncertainty = PLACE_RADIUS_KM[place.placePrecision];

      if (uncertainty !== null) {
        // Real kilometres, unless that would come out too small to see at this size.
        const drawKm = Math.max(uncertainty, (MIN_UNCERTAINTY_PX / radius) * EARTH_RADIUS_KM);
        const ring = circlePath(place.lng, place.lat, drawKm);
        const trace = () => {
          let started = false;
          ctx.beginPath();
          for (const [lng, lat] of ring) {
            const rp = project(lng, lat, centre, radius, cx, cy);
            if (!rp.visible) { started = false; continue; }
            if (started) ctx.lineTo(rp.x, rp.y); else { ctx.moveTo(rp.x, rp.y); started = true; }
          }
        };
        ctx.setLineDash([4, 4]);
        // A dark line under the dashes, so they survive a pale desert as well as a dark ocean.
        trace();
        ctx.strokeStyle = palette.markerOutline;
        ctx.globalAlpha = isActive ? 0.6 : 0.25;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        trace();
        ctx.strokeStyle = colour;
        ctx.globalAlpha = isActive ? 0.9 : 0.35;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // The active place is a small waiting point until the spark reaches it.
      const landed = isActive ? Math.min(1, Math.max(0, (flown - 0.86) / 0.14)) : 1;
      const r = isActive ? 2 + 3.2 * landed : index === hovered ? 4.4 : lit ? 2.4 : 1.7;
      const facing = Math.max(0, p.depth);
      if (isActive) shine(glows.marker, p.x, p.y, 74 * landed, 0.75 * landed);
      else if (lit) shine(glows.ember, p.x, p.y, index === hovered ? 46 : 30, 0.35 + 0.5 * facing);
      ctx.globalAlpha = isActive ? 1 : lit ? 0.6 + 0.4 * facing : 0.25 + 0.4 * facing;
      // Outline first, fill second: this is what makes a pin findable on any terrain.
      ctx.beginPath();
      ctx.arc(p.x, p.y, r + 1.3, 0, Math.PI * 2);
      ctx.fillStyle = palette.markerOutline;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = colour;
      ctx.fill();

      if (isActive && landed > 0) {
        // White-hot in the middle and, where no uncertainty ring already says so, a thin circle around it.
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 0.42, 0, Math.PI * 2);
        ctx.fillStyle = "#fff6ec";
        ctx.fill();
        if (uncertainty === null) {
          ctx.globalAlpha = 0.7 * landed;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 11, 0, Math.PI * 2);
          ctx.strokeStyle = palette.marker;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      hits.push({ index, x: p.x, y: p.y });
      if (isActive) {
        // The strip offers to turn the globe back once the reader has dragged the active place
        // away from the middle of the disc, or over the horizon.
        const off = Math.hypot(p.x - cx, p.y - cy) > OFF_CENTRE_PX;
        if (off !== offCentreRef.current) {
          offCentreRef.current = off;
          onOffCentreChange?.(off);
        }
      }
    });
    hitsRef.current = hits;
    // The active place can also be on the far side, which counts as off centre.
    if (activePlaceHidden && !offCentreRef.current) {
      offCentreRef.current = true;
      onOffCentreChange?.(true);
    }

    if (flight && flown < 1) {
      // On its way: a tail that narrows and cools behind a white-hot head, above the ground.
      const at = (s: number) => {
        const [lng, lat] = pointOnPath(flight.path, s);
        return projectRaised(lng, lat, flight.height * Math.sin(Math.PI * s), centre, radius, cx, cy);
      };
      const head = easeSpark(flown);
      ctx.strokeStyle = palette.spark;
      ctx.lineCap = "round";
      const steps = 28;
      let before = at(Math.max(0, head - TAIL));
      for (let i = 1; i <= steps; i++) {
        const k = i / steps;
        const here = at(Math.max(0, head - TAIL * (1 - k)));
        if (before.visible && here.visible) {
          ctx.globalAlpha = k * k * 0.9;
          ctx.lineWidth = 0.4 + 2.8 * k;
          ctx.beginPath();
          ctx.moveTo(before.x, before.y);
          ctx.lineTo(here.x, here.y);
          ctx.stroke();
        }
        before = here;
      }
      ctx.globalAlpha = 1;
      if (before.visible) shine(glows.spark, before.x, before.y, 92, 1);
    } else if (flight && burst < 1) {
      // Landed: a ring runs out over the ground and embers fly off it.
      const [lng, lat] = flight.path[flight.path.length - 1];
      const p = project(lng, lat, centre, radius, cx, cy);
      if (p.visible) {
        const out = 1 - Math.pow(1 - burst, 3);
        const fade = 1 - burst;
        shine(glows.spark, p.x, p.y, 150 * (0.5 + 0.5 * out), fade * fade);
        ctx.strokeStyle = palette.spark;
        for (const [reach, weight] of [[64, 1.6], [104, 0.7]] as const) {
          ctx.globalAlpha = fade * 0.7;
          ctx.lineWidth = weight * fade + 0.2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 6 + reach * out, 0, Math.PI * 2);
          ctx.stroke();
        }
        for (let i = 0; i < EMBERS; i++) {
          // The golden angle spreads them evenly without a visible pattern, and without chance.
          const angle = i * 2.39996;
          const reach = (34 + ((i * 37) % 58)) * out;
          const x = p.x + Math.cos(angle) * reach;
          const y = p.y + Math.sin(angle) * reach + 16 * burst * burst;
          shine(glows.ember, x, y, 5 + ((i * 13) % 8), fade);
        }
      }
    }

    // Frames run while the camera is moving, the spark is alight or a hand is on the globe; a
    // settled, untouched globe costs nothing.
    const moving = t < 1 || flightRef.current !== null || dragRef.current !== null;
    if (settledRef.current === moving) {
      settledRef.current = !moving;
      setSettled(!moving);
    }
    if (moving) frame = requestAnimationFrame(draw);
    };

    const request = () => {
      if (frame === null) frame = requestAnimationFrame(draw);
    };
    requestDrawRef.current = request;
    request();
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      requestDrawRef.current = () => {};
    };
  }, [activeIndex, hovered, onOffCentreChange, places, road, size]);

  /** Degrees of rotation per pixel dragged, so the point under the finger roughly keeps up. */
  const dragScale = (radiusPx: number) => 180 / Math.PI / Math.max(1, radiusPx);

  const startDrag = (event: React.PointerEvent<HTMLCanvasElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, moved: 0 };
    // Whatever turn was in flight stops here; the globe is the reader's now.
    const cam = camera.current;
    cam.from = cam.current;
    cam.to = cam.current;
    cam.duration = 0;
    setDragging(true);
    onGrab?.();
    requestDrawRef.current();
  };

  const moveDrag = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    drag.x = event.clientX;
    drag.y = event.clientY;
    drag.moved += Math.hypot(dx, dy);

    const layout = layoutFor(size.width, size.height);
    const scale = dragScale(Math.min(size.width, size.height) * layout.radiusScale);
    const cam = camera.current;
    const next = {
      lng: ((cam.current.lng - dx * scale + 540) % 360) - 180,
      // Stop just short of the poles: at 90 degrees the globe has no "up" left to turn towards.
      lat: Math.max(-89, Math.min(89, cam.current.lat + dy * scale)),
    };
    cam.current = next;
    cam.from = next;
    cam.to = next;
    requestDrawRef.current();
  };

  const endDrag = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const drag = dragRef.current;
    dragRef.current = null;
    setDragging(false);
    if (!drag || drag.pointerId !== event.pointerId) return;
    // A press that barely moved is a click on a pin, not a turn of the globe.
    if (drag.moved < 5) {
      const index = nearestPin(event);
      if (index !== null && onSelect) onSelect(index);
    }
  };

  const nearestPin = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    let best: { index: number; d: number } | null = null;
    for (const hit of hitsRef.current) {
      const d = Math.hypot(hit.x - x, hit.y - y);
      if (d < 14 && (!best || d < best.d)) best = { index: hit.index, d };
    }
    return best?.index ?? null;
  };

  const layout = layoutFor(size.width, size.height);
  const hoveredPlace = hovered === null || dragging ? undefined : places[hovered];
  const beating = settled && active !== undefined && size.width > 0;

  return (
    <>
      {/* The sphere, by the graphics card. Under the drawing canvas, which takes the pointer. */}
      <canvas
        ref={glCanvasRef}
        aria-hidden
        width={Math.round(size.width * size.dpr)}
        height={Math.round(size.height * size.dpr)}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    <canvas
      ref={canvasRef}
      aria-hidden
      role="presentation"
      data-label={ariaLabel}
      width={Math.round(size.width * size.dpr)}
      height={Math.round(size.height * size.dpr)}
      onPointerDown={startDrag}
      onPointerMove={(e) => {
        if (dragRef.current) moveDrag(e);
        else {
          const pin = nearestPin(e);
          setHovered(pin);
          const label = labelRef.current;
          if (pin !== null && label) {
            const at = hitsRef.current.find((hit) => hit.index === pin);
            if (at) label.style.transform = `translate(${at.x}px, ${at.y}px)`;
          }
        }
      }}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={() => setHovered(null)}
      // Absolute with an explicit size, both of which are needed. In normal flow the stage is a
      // flex item, so a percentage height on a child collapses to zero; and a canvas is a replaced
      // element, so inset-0 alone would leave it at its intrinsic size (the width/height
      // attributes, which start at zero) instead of stretching. Absolute also puts it under the card.
      className={`absolute inset-0 h-full w-full touch-none ${dragging ? "cursor-grabbing" : hovered !== null ? "cursor-pointer" : "cursor-grab"} ${className ?? ""}`}
    />
      {/* The heartbeat of the place in the middle. An element rather than a drawing, so that it can
          go on for ever without waking the canvas. */}
      {beating && !offCentre && (
        <span
          aria-hidden
          className="beacon pointer-events-none absolute -ml-12 -mt-12 size-24 rounded-full border border-[var(--globe-marker)]"
          style={{ left: size.width * layout.focusX, top: size.height * layout.focusY }}
        />
      )}
      <div ref={labelRef} aria-hidden className="pointer-events-none absolute left-0 top-0 z-10">
        {hoveredPlace?.title && (
          <span className="absolute bottom-4 left-0 w-max max-w-[16rem] -translate-x-1/2 rounded-md border border-line bg-raised px-3 py-1.5 font-display text-small leading-snug text-primary shadow-lg backdrop-blur-md">
            {hoveredPlace.title}
          </span>
        )}
      </div>
    </>
  );
}
