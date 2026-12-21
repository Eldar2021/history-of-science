import { describe, expect, it } from "vitest";
import { imageUrl, imageProps, opensWithImage } from "./media";

describe("imageUrl", () => {
  it("passes a full address through untouched", () => {
    expect(imageUrl("https://upload.wikimedia.org/a.png")).toBe("https://upload.wikimedia.org/a.png");
    expect(imageUrl("HTTP://example.test/a.png")).toBe("HTTP://example.test/a.png");
  });
  it("resolves a bucket path against the Supabase URL, leading slash or not", () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://db.test";
    expect(imageUrl("principia.jpg")).toBe("https://db.test/storage/v1/object/public/images/principia.jpg");
    expect(imageUrl("/principia.jpg")).toBe("https://db.test/storage/v1/object/public/images/principia.jpg");
  });
});

const original = "https://upload.wikimedia.org/wikipedia/commons/a/a2/R%C3%B3zsa_P%C3%A9ter.png";

describe("imageProps", () => {
  it("never sends a Commons original", () => {
    const p = imageProps(original);
    expect(p.src).toBe("https://commons.wikimedia.org/wiki/Special:FilePath/R%C3%B3zsa_P%C3%A9ter.png?width=960");
    expect(p.srcSet).toContain("?width=500 500w");
    expect(p.srcSet).not.toContain("upload.wikimedia.org");
  });

  it("reads the file name out of a thumbnail address", () => {
    const p = imageProps("https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Newton_Cannon.svg/800px-Newton_Cannon.svg.png");
    expect(p.src).toBe("https://commons.wikimedia.org/wiki/Special:FilePath/Newton_Cannon.svg?width=960");
  });

  it("leaves every other host alone", () => {
    expect(imageProps("https://example.org/a.jpg")).toEqual({ src: "https://example.org/a.jpg" });
  });
});

describe("opensWithImage", () => {
  it("matches the first figure, however the name is encoded", () => {
    const body = `Text.\n\n![A portrait](https://upload.wikimedia.org/wikipedia/commons/a/a2/Rózsa_Péter.png "X · Public domain · https://x")`;
    expect(opensWithImage(body, original)).toBe(true);
  });

  it("ignores a later figure, another picture and an empty body", () => {
    expect(opensWithImage(`![a](https://example.org/a.jpg)\n\n![b](${original})`, original)).toBe(false);
    expect(opensWithImage("No pictures.", original)).toBe(false);
    expect(opensWithImage(null, original)).toBe(false);
  });
});
