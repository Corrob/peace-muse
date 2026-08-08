import { describe, expect, it } from "vitest";
import { ESSAYS, READING_INTRO, READING_ORDER, REVIEWED, REVIEWED_LABEL } from "./essays";
import type { Block } from "./essays";
import { parseInline, slugify } from "./inline";

const ALL_BLOCKS: Block[] = [
  ...ESSAYS.flatMap((e) => e.blocks),
  ...READING_INTRO,
  ...READING_ORDER,
];

/** Every string a reader actually sees, from wherever it lives on a block. */
const proseOf = (b: Block): string[] => {
  switch (b.k) {
    case "list":
      return b.items;
    case "try":
      return [b.title, ...b.items];
    default:
      return [b.t];
  }
};

const hrefs = ALL_BLOCKS.flatMap(proseOf)
  .flatMap(parseInline)
  .filter((t) => t.k === "link")
  .map((t) => t.href);

describe("essay links", () => {
  it("points every cross-reference at a page that exists", () => {
    const known = new Set([
      "/read",
      // Rendered by <Prose> from READING_ORDER's h2, which slugify()s to this.
      "/read#why-this-order",
      "/about",
      "/about#care",
      "/about#author",
      "/about#lineage",
      "/about#evidence",
      "/practice",
      ...ESSAYS.map((e) => `/read/${e.slug}`),
    ]);
    const internal = hrefs.filter((h) => h.startsWith("/"));
    expect(internal.length).toBeGreaterThan(0);
    expect(internal.filter((h) => !known.has(h))).toEqual([]);
  });

  it("cites sources over https, never bare or insecure", () => {
    const external = hrefs.filter((h) => !h.startsWith("/"));
    expect(external.filter((h) => !h.startsWith("https://"))).toEqual([]);
  });

  it("closes every link — no href truncated mid-path", () => {
    // A parenthesised DOI cut short by the parser leaves an unbalanced href.
    const unbalanced = hrefs.filter(
      (h) => (h.match(/\(/g)?.length ?? 0) !== (h.match(/\)/g)?.length ?? 0),
    );
    expect(unbalanced).toEqual([]);
  });
});

describe("essay headings", () => {
  it("gives each essay unique anchors, so the contents list can't collide", () => {
    for (const e of ESSAYS) {
      const slugs = e.blocks.filter((b) => b.k === "h2").map((b) => slugify(b.t));
      expect(slugs.length).toBeGreaterThan(2);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });
});

describe("essay metadata", () => {
  it("keeps descriptions short enough that search results don't truncate", () => {
    for (const e of ESSAYS) {
      expect(e.description.length, `${e.slug} description`).toBeLessThanOrEqual(160);
    }
  });

  it("keeps title tags short enough to survive with the brand suffix", () => {
    for (const e of ESSAYS) {
      const rendered = `${e.titleTag ?? e.title} — Peace Muse`;
      expect(rendered.length, `${e.slug} title`).toBeLessThanOrEqual(62);
    }
  });

  it("uses a slug, word, and color for each of the four steps", () => {
    expect(ESSAYS.map((e) => e.slug)).toEqual(["look", "let", "learn", "love"]);
    for (const e of ESSAYS) {
      expect(e.color).toMatch(/^#[0-9a-f]{6}$/);
      expect(e.minutes).toBeGreaterThan(0);
    }
  });

  it("derives the review label from the review date", () => {
    expect(REVIEWED).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(REVIEWED_LABEL).toBe("July 2026");
  });
});

describe("essay structure", () => {
  it("carries the running example through all four essays", () => {
    for (const e of ESSAYS) {
      expect(e.blocks.filter((b) => b.k === "scene").length, e.slug).toBe(1);
      expect(e.blocks[0].k, `${e.slug} opens on the scene`).toBe("scene");
    }
  });

  it("ends every essay with a way to run it on paper", () => {
    for (const e of ESSAYS) {
      expect(e.blocks.filter((b) => b.k === "try").length, e.slug).toBe(1);
    }
  });
});
