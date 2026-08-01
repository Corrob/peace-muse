// The tiny markup subset the essays are written in, and the anchor slugs their
// headings get. Kept free of React so it can be tested directly — this parser
// has already shipped one bug (DOIs containing parentheses, truncated mid-URL).

export type Token =
  | { k: "text"; t: string }
  | { k: "em"; t: string }
  | { k: "strong"; t: string }
  | { k: "link"; t: string; href: string };

/**
 * Three rules, deliberately: `*emphasis*`, `**strong**`, `[text](href)`.
 *
 * The href half tolerates one level of nested parentheses, because several of
 * the DOIs cited in the essays contain them — 10.1016/S0065-2601(06)38002-1,
 * say. A plain [^)]+ truncates those links and spills the rest into the prose.
 */
const INLINE =
  /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^()\s]*(?:\([^()\s]*\)[^()\s]*)*)\)/g;

export function parseInline(text: string): Token[] {
  const out: Token[] = [];
  let last = 0;
  let m: RegExpExecArray | null;

  INLINE.lastIndex = 0;
  while ((m = INLINE.exec(text)) !== null) {
    if (m.index > last) out.push({ k: "text", t: text.slice(last, m.index) });
    const [, strong, em, label, href] = m;
    if (strong) out.push({ k: "strong", t: strong });
    else if (em) out.push({ k: "em", t: em });
    else if (label && href) out.push({ k: "link", t: label, href });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ k: "text", t: text.slice(last) });
  return out;
}

/** A link to somewhere else on this site, rather than a citation. */
export const isInternal = (href: string) => href.startsWith("/");

/** Stable anchor for a heading, so sections stay linkable. */
export const slugify = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
