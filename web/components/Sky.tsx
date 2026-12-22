/** Left %, top %, seconds of delay, seconds of period. Placed by hand, away from where the text sits. */
const STARS = [
  [4, 14, 0, 5.2], [13, 71, 2.1, 6.4], [22, 9, 3.4, 4.8], [31, 58, 1.2, 7.1], [38, 21, 4.1, 5.6], [44, 80, 0.7, 6.1],
  [49, 11, 2.8, 5], [57, 66, 3.9, 6.8], [63, 5, 1.7, 5.4], [74, 88, 0.4, 7.4], [83, 12, 3.1, 4.9], [91, 38, 1.5, 6.2],
  [95, 74, 4.6, 5.7], [97, 7, 2.4, 6.6],
] as const;

/** A few stars that breathe, over the still ones. Pure CSS; they stand still under reduced motion. */
export function Sky({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {STARS.map(([left, top, delay, period]) => (
        <span key={`${left}-${top}`} className="twinkle" style={{ left: `${left}%`, top: `${top}%`, animationDelay: `-${delay}s`, animationDuration: `${period}s` }} />
      ))}
    </div>
  );
}

/** The mark of the site: uchkun, a spark. Decoration beside the name, never instead of it. */
export function SparkMark({ className = "size-4" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className}>
      <path d="M12 0c.9 7.2 3.8 10.6 12 12-8.2 1.4-11.1 4.8-12 12-.9-7.2-3.8-10.6-12-12C8.200 10.600 11.100 7.200 12 0Z" fill="currentColor" />
    </svg>
  );
}
