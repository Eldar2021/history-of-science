"use client";

import { useRef, useState } from "react";
import { formatYear, type Locale } from "@/lib/i18n/formatYear";
import { nearestByUnit, type RibbonEra, type StripEvent } from "@/lib/globe/strip";

/** An era narrower than this fraction of the axis has no room for its name. */
const NAMEABLE = 0.1;

type Props = {
  events: StripEvent[];
  eras: RibbonEra[];
  index: number;
  locale: Locale;
  onSelect: (index: number) => void;
};

/**
 * The real time axis, above the strip of cards.
 *
 * Fifty cards of equal width flatten 2600 years into fifty equal steps, which is the opposite of
 * what this site is about ("how slowly it started, and how fast it got"). The ribbon is where the
 * shape of history stays true: antiquity long and nearly empty, the last two centuries crowded.
 * Positions come from lib/timeline/xScale, the one time scale (ADR-006). It works as a fuse: what
 * has been travelled is alight, and the spark at its end is now.
 *
 * Hidden from assistive technology on purpose: it is a pointer shortcut to something already
 * reachable - every event is a link in the strip below, and the era name is beside the globe.
 */
export function TimeRibbon({ events, eras, index, locale, onSelect }: Props) {
  const barRef = useRef<HTMLDivElement>(null);
  /** The event under the mouse, named before it is chosen: in 1900 a pixel is several years. */
  const [hovered, setHovered] = useState<number | null>(null);

  const nearest = (clientX: number) => {
    const rect = barRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return -1;
    return nearestByUnit(events, (clientX - rect.left) / rect.width);
  };

  const unit = events[index].unit;
  const preview = hovered === null ? undefined : events[hovered];

  return (
    <div
      ref={barRef}
      aria-hidden
      onPointerDown={(event) => { const found = nearest(event.clientX); if (found >= 0) onSelect(found); }}
      onPointerMove={(event) => { if (event.pointerType === "mouse") setHovered(nearest(event.clientX)); }}
      onPointerLeave={() => setHovered(null)}
      className="relative mx-5 h-8 cursor-pointer touch-none select-none"
    >
      {eras.map((era) => {
        const here = unit >= era.startUnit && unit < era.endUnit;
        return (
          <span
            key={era.slug}
            className={`absolute bottom-0 top-0 overflow-hidden whitespace-nowrap border-l border-line pl-1.5 text-[11px] transition-colors duration-700 ${here ? "text-era" : "text-muted/60"}`}
            style={{ left: `${era.startUnit * 100}%`, width: `${(era.endUnit - era.startUnit) * 100}%` }}
          >
            {/* The recent eras are a few decades each and their names do not fit; a clipped word is
                worse than none, and the text beside the globe already names the reader's era. */}
            {era.endUnit - era.startUnit > NAMEABLE && <span className="hidden sm:inline">{era.name}</span>}
          </span>
        );
      })}

      <span className="absolute inset-x-0 bottom-0 h-px bg-line" />

      {events.map((event, i) => (
        <span
          key={event.slug}
          className={`absolute bottom-0 w-px -translate-x-1/2 transition-[height,background-color] duration-300 ${
            i === hovered ? "h-4 bg-primary" : i <= index ? "h-2.5 bg-[var(--globe-ember)]" : "h-1.5 bg-muted/50"
          }`}
          style={{ left: `${event.unit * 100}%` }}
        />
      ))}

      {/* The fuse and its spark. Both move by transform alone. */}
      <span
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-linear-to-r from-transparent to-[var(--globe-ember)] transition-transform duration-1000 ease-fall"
        style={{ transform: `scaleX(${unit})` }}
      />
      <span className="absolute inset-x-0 bottom-0 transition-transform duration-1000 ease-fall" style={{ transform: `translateX(${unit * 100}%)` }}>
        <span className="absolute -bottom-[3px] -left-1 size-2 rounded-full bg-[#fff6e6] shadow-[0_0_14px_4px_var(--globe-ember)]" />
      </span>

      {preview && (
        <span
          className="pointer-events-none absolute bottom-10 z-10 w-max max-w-[16rem] rounded-md border border-line bg-raised px-3 py-1.5 shadow-lg backdrop-blur-md"
          // Slides from its left edge to its right one along the axis, so it never leaves the screen.
          style={{ left: `${preview.unit * 100}%`, transform: `translateX(-${preview.unit * 100}%)` }}
        >
          <span className="block font-display text-xs tabular text-era">{formatYear(preview.year, preview.precision, locale)}</span>
          <span className="block font-display text-small leading-snug text-primary">{preview.title}</span>
        </span>
      )}
    </div>
  );
}
