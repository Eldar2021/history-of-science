/** Data-cache tags (doc/architecture.md "Admin → instant publishing on the site"). The admin save action updates them. */
export const TIMELINE_TAG = "timeline";
export const eventTag = (slug: string) => `event:${slug}`;
/** Safety net: even without an explicit update, cached reads refresh within 5 minutes. */
export const FALLBACK_REVALIDATE_SECONDS = 300;
