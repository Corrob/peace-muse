import { describe, expect, it } from "vitest";
import { isInternal, parseInline, slugify } from "./inline";

describe("parseInline", () => {
  it("passes plain text straight through", () => {
    expect(parseInline("just words")).toEqual([{ k: "text", t: "just words" }]);
  });

  it("reads emphasis and strong", () => {
    expect(parseInline("*soft* and **loud**")).toEqual([
      { k: "em", t: "soft" },
      { k: "text", t: " and " },
      { k: "strong", t: "loud" },
    ]);
  });

  it("prefers strong over emphasis, so ** is never read as two *", () => {
    expect(parseInline("**both**")).toEqual([{ k: "strong", t: "both" }]);
  });

  it("keeps the text around a link, in order", () => {
    expect(parseInline("see [the study](https://example.org/x) for more")).toEqual([
      { k: "text", t: "see " },
      { k: "link", t: "the study", href: "https://example.org/x" },
      { k: "text", t: " for more" },
    ]);
  });

  // The regression that shipped: a plain [^)]+ href stopped at the first
  // parenthesis, truncating the URL and spilling "38002-1)" into the prose.
  it("keeps a DOI that contains parentheses intact", () => {
    const [tok] = parseInline(
      "[Gollwitzer and Sheeran (2006)](https://doi.org/10.1016/S0065-2601(06)38002-1) found",
    );
    expect(tok).toEqual({
      k: "link",
      t: "Gollwitzer and Sheeran (2006)",
      href: "https://doi.org/10.1016/S0065-2601(06)38002-1",
    });
  });

  it("handles several links in one paragraph", () => {
    const links = parseInline(
      "[one](https://a.example) then [two](https://b.example)",
    ).filter((t) => t.k === "link");
    expect(links.map((l) => l.href)).toEqual(["https://a.example", "https://b.example"]);
  });

  it("leaves a lone asterisk as literal text", () => {
    expect(parseInline("2 * 3 = 6")).toEqual([{ k: "text", t: "2 * 3 = 6" }]);
  });

  it("does not carry regex state between calls", () => {
    const first = parseInline("*a* *b* *c*");
    expect(parseInline("*a* *b* *c*")).toEqual(first);
  });

  it("returns nothing for an empty string", () => {
    expect(parseInline("")).toEqual([]);
  });
});

describe("isInternal", () => {
  it("treats a rooted path as internal and a URL as external", () => {
    expect(isInternal("/read/let")).toBe(true);
    expect(isInternal("https://doi.org/10.1037/a0023503")).toBe(false);
    expect(isInternal("tel:988")).toBe(false);
  });
});

describe("slugify", () => {
  it("makes a heading into an anchor", () => {
    expect(slugify("What the step actually is")).toBe("what-the-step-actually-is");
  });

  it("drops punctuation and collapses the gaps it leaves", () => {
    expect(slugify("Let’s go — now")).toBe("lets-go-now");
    expect(slugify("One small step, in if-then form")).toBe(
      "one-small-step-in-if-then-form",
    );
  });
});
