/**
 * Where the globe sits in its stage, shared by the canvas and the text beside it so the two cannot
 * drift. Two shapes: *stacked* (a phone, or a tablet held upright) puts the globe high and the text
 * under it; *wide* puts the text on the left and the globe on the right, large enough to run off the
 * screen. The text never covers the place it is talking about.
 *
 * `isWide` must say the same thing as the `wide:` variant in app/globals.css.
 */
export type GlobeLayout = {
  /** Centre of the sphere, as a fraction of the stage. */
  focusX: number;
  focusY: number;
  /** Sphere radius, as a fraction of the smaller side of the stage. */
  radiusScale: number;
};

export const WIDE_LAYOUT: GlobeLayout = { focusX: 0.69, focusY: 0.46, radiusScale: 0.47 };
export const STACKED_LAYOUT: GlobeLayout = { focusX: 0.5, focusY: 0.29, radiusScale: 0.5 };

export const isWide = (width: number, height: number): boolean =>
  width >= 1024 || (width >= 640 && width / Math.max(1, height) >= 1.3);

export const layoutFor = (width: number, height: number): GlobeLayout =>
  isWide(width, height) ? WIDE_LAYOUT : STACKED_LAYOUT;
