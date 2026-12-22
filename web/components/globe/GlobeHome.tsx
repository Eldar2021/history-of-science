"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { Sky } from "@/components/Sky";
import { formatYearParts, type Locale } from "@/lib/i18n/formatYear";
import { formatPlaceParts } from "@/lib/i18n/formatPlace";
import type { GlobeEvent } from "@/lib/globe/events";
import type { RibbonEra, StripEvent } from "@/lib/globe/strip";
import { EventStrip } from "./EventStrip";
import { Globe } from "./Globe";
import { RollingYear } from "./RollingYear";
import { TimeRibbon } from "./TimeRibbon";

/** How long the journey rests on an event before the spark moves on: long enough to read the summary. */
const REST_MS = 7000;

type Props = {
  /** Every event, in order: this page is the timeline now (ADR-024). */
  events: StripEvent[];
  /** The subset the globe can point at, in the same order. */
  places: GlobeEvent[];
  eras: RibbonEra[];
  locale: Locale;
};

/**
 * The home page: a globe that turns to wherever the current event happened, and, along the foot,
 * the whole timeline as a strip of cards.
 *
 * The first event is rendered on the server, so the page has real text before any script runs, and
 * the strip is a list of real links, so a reader without JavaScript still has every event. A shared
 * ?event=... link is picked up after mount rather than on the server, which keeps this page
 * statically rendered; the globe turns to it, which reads as intent rather than as a correction.
 */
export function GlobeHome({ events, places, eras, locale }: Props) {
  const t = useTranslations("home");
  const [index, setIndex] = useState(0);
  /** True once the reader has turned the globe away from the active place by hand. */
  const [offCentre, setOffCentre] = useState(false);
  /** Bumped to ask the globe to turn back, when the active event has not itself changed. */
  const [recenterKey, setRecenterKey] = useState(0);
  /** Whether the strip is showing its cards big enough to read. */
  const [expanded, setExpanded] = useState(false);
  /** The journey: the spark moves on by itself until the reader touches anything. */
  const [playing, setPlaying] = useState(false);
  /** False until the first move, so the first screen is simply there and does not animate in. */
  const [travelled, setTravelled] = useState(false);
  /** The URL only starts carrying ?event= once the reader has actually moved. */
  const moved = useRef(false);

  const select = useCallback((next: number) => {
    setPlaying(false);
    setTravelled(true);
    setIndex((current) => {
      if (next === current) return current;
      moved.current = true;
      return next;
    });
  }, []);

  const step = useCallback((delta: number) => {
    setTravelled(true);
    setIndex((current) => {
      const next = Math.min(events.length - 1, Math.max(0, current + delta));
      if (next !== current) moved.current = true;
      return next;
    });
  }, [events.length]);

  /** A pin on the globe belongs to an event; the globe knows its own index, not the strip's. */
  const stripIndexOfPlace = useMemo(() => {
    const map: number[] = [];
    events.forEach((event, i) => { if (event.globeIndex !== null) map[event.globeIndex] = i; });
    return map;
  }, [events]);

  /**
   * How far along the road we are. An event with no single place leaves the globe where it was
   * (ADR-025), and the road it has travelled should stay drawn behind it rather than disappear.
   */
  const trailTo = useMemo(() => {
    for (let i = index; i >= 0; i--) {
      const at = events[i].globeIndex;
      if (at !== null) return at;
    }
    return 0;
  }, [events, index]);

  useEffect(() => {
    // Syncing state from an external system - the URL - which is exactly what an effect is for.
    // It cannot be read during render: the page is prerendered at build time and the query string
    // only exists in the browser, so reading it while rendering would break hydration.
    const slug = new URLSearchParams(window.location.search).get("event");
    if (!slug) return;
    const found = events.findIndex((e) => e.slug === slug);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (found >= 0) setIndex(found);
  }, [events]);

  useEffect(() => {
    if (!moved.current) return;
    // replaceState, not pushState: the back button should leave the home page, not walk back
    // through fifty events one at a time. Opening an event still pushes a real entry.
    const url = new URL(window.location.href);
    url.searchParams.set("event", events[index].slug);
    window.history.replaceState(null, "", url);
  }, [index, events]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      // Not while the event sheet or the honesty dialog is open, and not while someone is typing.
      if (document.querySelector("[role=dialog]") || document.querySelector("dialog[open]")) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.isContentEditable || /^(input|textarea|select)$/i.test(target.tagName))) return;
      event.preventDefault();
      setPlaying(false);
      step(event.key === "ArrowRight" ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      // Nobody is watching while a story or a dialog is open, or while the tab is in the background.
      if (document.hidden || document.querySelector("[role=dialog], dialog[open]")) return;
      if (index >= events.length - 1) setPlaying(false);
      else step(1);
    }, REST_MS);
    return () => window.clearInterval(timer);
  }, [playing, index, events.length, step]);

  const togglePlaying = () => {
    if (playing) { setPlaying(false); return; }
    // Leaves at once: a button that appears to do nothing for seven seconds is a broken button.
    if (index >= events.length - 1) select(0);
    else step(1);
    setPlaying(true);
  };

  const current = events[index];
  const era = eras.find((e) => e.name === current.era);
  const year = formatYearParts(current.year, current.precision, locale);
  const place = formatPlaceParts(current.placeName, current.placePrecision, locale);
  return (
    <main
      id="main"
      className="globe-stage era-light relative h-[100dvh] w-full overflow-hidden bg-[var(--globe-space)]"
      style={era ? ({ "--era-hue": `var(--era-${era.slug})` } as React.CSSProperties) : undefined}
    >
      <div aria-hidden className="era-sky absolute inset-0" />
      <Globe
        places={places}
        activeIndex={current.globeIndex ?? -1}
        trailTo={trailTo}
        recenterKey={recenterKey}
        offCentre={offCentre}
        onGrab={() => setPlaying(false)}
        onSelect={(at) => select(stripIndexOfPlace[at] ?? index)}
        onOffCentreChange={setOffCentre}
      />

      <Sky />
      {/* On a phone the text stands on the foot of the globe; this is the ground under it. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[68%] bg-linear-to-t from-[var(--globe-space)] from-45% to-transparent wide:hidden" />

      {/* The site's own bar, with no background of its own, floating on the sky (ADR-024). */}
      <SiteHeader over />

      {/* The question the whole site answers. It stays in the document for readers and search engines
          even on a phone, where there is no room to show it. The wrapper does the positioning:
          sr-only makes the heading itself absolute, and not-sr-only would undo any placement put on it. */}
      <div className="pointer-events-none absolute left-[max(1.25rem,4vw)] top-[4.5rem] z-10">
        <h1 className="sr-only font-display text-lg italic leading-snug text-secondary wide:not-sr-only short:hidden">{t("question")}</h1>
      </div>

      {/* Where we are in the walk, for somebody listening rather than looking; the strip says it
          by sight, and by aria-current to anything reading the list. */}
      <p aria-live="polite" className="sr-only">{t("progress", { index: index + 1, total: events.length })}</p>

      {/* When, what, why: no box around it, the sky is the page. The whole block is the link. */}
      <Link
        href={`/event/${current.slug}`}
        onClick={() => setPlaying(false)}
        className={`group hero-shadow absolute inset-x-5 bottom-[10.75rem] z-10 block rounded-lg transition-[opacity,translate] duration-300 wide:inset-x-auto wide:bottom-auto wide:left-[max(1.25rem,4vw)] wide:top-[calc(50%-2.25rem)] wide:w-[min(38vw,36rem)] wide:-translate-y-1/2 short:top-14 short:translate-y-0 ${
          // The open strip is the reading surface on a phone, and this would be under it.
          expanded ? "max-sm:invisible wide:-translate-y-[58%] short:translate-y-0" : ""
        }`}
      >
        {/* The lead-in a screen reader hears first. As content rather than an aria-label, so the
            accessible name still contains everything in the block instead of replacing it. */}
        <span className="sr-only">{t("openEvent", { title: current.title })}</span>
        {current.era && (
          <p className="flex items-center gap-2.5 text-xs text-era sm:text-sm short:hidden">
            <span aria-hidden className="h-px w-8 bg-current opacity-70" />
            {current.era}
          </p>
        )}
        {/* Always takes its line, so the year does not jump when "around" comes and goes. */}
        <p className="mt-2 h-5 short:mt-0 font-display text-sm italic text-muted">{year.qualifier}</p>
        <p title={year.eraNote ?? undefined}>
          <RollingYear year={current.year} value={year.value} locale={locale} />
        </p>
        {/* A new key is a new element, which is what starts the entrance again. */}
        <div key={current.slug}>
          <h2 className={`mt-2 text-balance font-display text-xl leading-tight text-primary short:line-clamp-2 wide:mt-3 short:mt-0 wide:text-[min(2.6vw,2.1rem)] short:text-[1rem] ${travelled ? "rise" : ""}`}>{current.title}</h2>
          <p
            className={`mt-2 line-clamp-3 max-w-[34rem] text-sm leading-relaxed text-secondary wide:mt-3 wide:line-clamp-5 wide:text-[1rem] short:hidden ${travelled ? "rise" : ""}`}
            style={{ "--i": 1 } as React.CSSProperties}
          >
            {current.summary}
          </p>
          <p className={`mt-2 text-xs text-muted wide:mt-3 wide:text-sm short:hidden ${travelled ? "rise" : ""}`} style={{ "--i": 2 } as React.CSSProperties}>
            {place.value && (
              <span>
                {place.value}
                {place.note && <span className="text-muted/80"> · {place.note}</span>}
              </span>
            )}
          </p>
        </div>
        <span
          aria-hidden
          className="mt-3 inline-flex h-10 short:h-9 items-center gap-2 rounded-pill bg-primary px-5 text-sm font-medium text-[#0c0e15] transition [text-shadow:none] group-hover:bg-spark group-hover:shadow-[0_0_28px_var(--era-hue)] wide:mt-5 short:mt-2"
        >
          {t("readStory")}
          <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
        </span>
      </Link>

      {/* Sit back and watch: the spark walks from discovery to discovery by itself. */}
      <button
        type="button"
        onClick={togglePlaying}
        className={`absolute bottom-[10.75rem] right-5 z-10 flex h-10 items-center gap-2.5 overflow-hidden rounded-pill border border-line bg-elevated px-4 text-sm text-primary backdrop-blur-md transition hover:border-era ${expanded ? "max-sm:invisible wide:-translate-y-16" : ""}`}
      >
        <svg aria-hidden viewBox="0 0 12 12" className="size-3 fill-spark">
          {playing ? <path d="M2 1h3v10H2zM7 1h3v10H7z" /> : <path d="M2 .8 11 6l-9 5.200z" />}
        </svg>
        {t(playing ? "pause" : "play")}
        {playing && <span key={index} aria-hidden className="countdown absolute inset-x-0 bottom-0 h-0.5 bg-era" style={{ animationDuration: `${REST_MS}ms` }} />}
      </button>

      {/* The timeline itself: the axis, then every event as a card. */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <TimeRibbon events={events} eras={eras} index={index} locale={locale} onSelect={select} />
        <EventStrip
          events={events}
          index={index}
          locale={locale}
          onSelect={select}
          offCentre={offCentre}
          onRecenter={() => setRecenterKey((n) => n + 1)}
          expanded={expanded}
          onExpandedChange={setExpanded}
        />
      </div>
    </main>
  );
}
