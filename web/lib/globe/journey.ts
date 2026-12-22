/**
 * The spark (ADR-041): what flies from one discovery to the next when the reader moves in time.
 * Pure geometry and timing; Globe.tsx does the drawing and RollingYear.tsx the counting.
 */
import { fromContinuous, toContinuous } from "@/lib/timeline/xScale";
import { angularDistance, project, shortestLngDelta, type Centre, type ScreenPoint } from "./projection";

/** How long the ring and the embers live after the spark has landed. */
export const BURST_MS = 950;

/** A longer way takes longer, but never so long that the reader waits for it. */
export function flightMs(from: Centre, to: Centre): number {
  return 950 + 850 * (angularDistance(from.lng, from.lat, to.lng, to.lat) / Math.PI);
}

/** Peak height of the arc above the ground, in Earth radii: a hop stays low, a crossing soars. */
export function arcHeight(from: Centre, to: Centre): number {
  return Math.min(0.26, angularDistance(from.lng, from.lat, to.lng, to.lat) * 0.24);
}

/** Leaves at speed and settles. The spark runs ahead of the camera, which eases at both ends. */
export function easeSpark(t: number): number {
  const c = Math.min(1, Math.max(0, t));
  return 1 - Math.pow(1 - c, 2.4);
}

/** A point part way along a path of [lng, lat] points, between its neighbours. */
export function pointOnPath(path: Array<[number, number]>, s: number): [number, number] {
  const at = Math.min(1, Math.max(0, s)) * (path.length - 1);
  const i = Math.min(path.length - 1, Math.floor(at));
  const j = Math.min(path.length - 1, i + 1);
  const f = at - i;
  const [aLng, aLat] = path[i];
  const [bLng, bLat] = path[j];
  return [aLng + shortestLngDelta(aLng, bLng) * f, aLat + (bLat - aLat) * f];
}

/**
 * Project a point floating `height` Earth radii above the ground. Unlike a point on the ground it
 * can still be seen a little way round the far side, where it stands clear of the limb.
 */
export function projectRaised(lng: number, lat: number, height: number, centre: Centre, radius: number, cx: number, cy: number): ScreenPoint {
  const ground = project(lng, lat, centre, radius, cx, cy);
  const x = cx + (ground.x - cx) * (1 + height);
  const y = cy + (ground.y - cy) * (1 + height);
  return { x, y, depth: ground.depth, visible: ground.depth >= 0 || Math.hypot(x - cx, y - cy) > radius };
}

/** The year part way through a journey. Always a year that exists: there is no year 0 (ADR-004). */
export function yearBetween(from: number, to: number, t: number): number {
  if (t >= 1) return to;
  if (t <= 0) return from;
  const a = toContinuous(from);
  return fromContinuous(a + (toContinuous(to) - a) * t);
}
