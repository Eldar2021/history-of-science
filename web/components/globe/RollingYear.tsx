"use client";

import { useLayoutEffect, useRef } from "react";
import { formatYearParts, type Locale } from "@/lib/i18n/formatYear";
import { yearBetween } from "@/lib/globe/journey";
import { easeInOutCubic } from "@/lib/globe/projection";

const ROLL_MS = 1150;

/** The longer the year is written ("б.з.ч. 585", "MÖ 5. yüzyıl"), the smaller it has to be set. */
function looks(value: string): string {
  const size =
    value.length <= 5 ? "text-[min(22vw,16vh,6.5rem)] wide:text-[min(13vw,25vh,11rem)]"
    : value.length <= 9 ? "text-[min(16vw,14vh,5rem)] wide:text-[min(8.5vw,21vh,7.5rem)]"
    : "text-[min(11.5vw,10vh,3.25rem)] wide:text-[min(5vw,15vh,4.5rem)]";
  return `year-light -ml-[0.04em] block whitespace-nowrap pr-[0.05em] font-display leading-[1.05] tracking-tight tabular transition-[font-size] duration-300 short:text-[16vh] ${size}`;
}

type Props = {
  year: number;
  /** The finished text, already formatted with its precision: what the server renders and what the count ends on. */
  value: string;
  locale: Locale;
};

/**
 * The year, counting its way to the next one, so that a step along the strip is felt as the distance
 * it really is: eighty years flicker past, two thousand blur. Written straight to the element, since
 * sixty renders a second of the whole page would be a high price for a number.
 */
export function RollingYear({ year, value, locale }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  /** The year on screen right now, which is where an interrupted count carries on from. */
  const shown = useRef(year);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = (text: string) => { el.textContent = text; el.className = looks(text); };
    const from = shown.current;
    if (from === year || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      shown.current = year;
      show(value);
      return;
    }
    let frame = 0;
    const startedAt = performance.now();
    const tick = () => {
      const t = Math.min(1, (performance.now() - startedAt) / ROLL_MS);
      shown.current = yearBetween(from, year, easeInOutCubic(t));
      show(t < 1 ? formatYearParts(shown.current, "exact", locale).value : value);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(frame);
  }, [year, value, locale]);

  return <span ref={ref} className={looks(value)}>{value}</span>;
}
