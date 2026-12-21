/**
 * A picture is either an object in the `images` bucket or a full address someone pasted into the
 * admin (Wikimedia, most often). Both are allowed, so both have to resolve to something a browser
 * can fetch.
 */
export function imageUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  return `${base}/storage/v1/object/public/images/${pathOrUrl.replace(/^\/+/, "")}`;
}

/**
 * The file name of a Wikimedia Commons address, or null for any other picture. Originals there run to
 * 50 MB, so nothing from Commons is ever sent to a reader at full size.
 */
function commonsFile(url: string): string | null {
  const m = /^https?:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/([^/?#]+)/i.exec(url);
  return m ? m[1] : null;
}

/** Commons only renders a fixed set of widths (an arbitrary one, such as 800, answers 400). */
const COMMONS_WIDTHS = [500, 960, 1280] as const;

/**
 * Special:FilePath rather than a hand-built /thumb/ address: it redirects to the right rendering, and
 * to the original when that is smaller than what was asked for, where /thumb/ would fail.
 */
const commonsAt = (file: string, width: number) => `https://commons.wikimedia.org/wiki/Special:FilePath/${file}?width=${width}`;

/** `src`, and `srcSet` + `sizes` where the host can resize: spread onto an <img>. */
export function imageProps(pathOrUrl: string): { src: string; srcSet?: string; sizes?: string } {
  const src = imageUrl(pathOrUrl);
  const file = commonsFile(src);
  if (!file) return { src };
  return {
    src: commonsAt(file, 960),
    srcSet: COMMONS_WIDTHS.map((w) => `${commonsAt(file, w)} ${w}w`).join(", "),
    // The reading column never grows past ~700 px, on the page or in the panel.
    sizes: "(min-width: 768px) 700px, 100vw",
  };
}

const sameName = (file: string) => {
  try { return decodeURIComponent(file).replace(/ /g, "_"); } catch { return file; }
};

/** Whether the first picture of a Markdown body is this same picture, so the page need not show it twice. */
export function opensWithImage(body: string | null | undefined, pathOrUrl: string): boolean {
  const first = /!\[[^\]]*\]\(\s*<?([^\s)>]+)/.exec(body ?? "")?.[1];
  if (!first) return false;
  const [a, b] = [imageUrl(first), imageUrl(pathOrUrl)].map((u) => sameName(commonsFile(u) ?? u));
  return a === b;
}
