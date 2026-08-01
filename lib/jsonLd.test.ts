import { describe, expect, it } from "vitest";
import { serializeJsonLd } from "./jsonLd";

describe("serializeJsonLd", () => {
  it("round-trips ordinary data", () => {
    const data = { "@type": "Article", headline: "Warmth first" };
    expect(JSON.parse(serializeJsonLd(data))).toEqual(data);
  });

  it("cannot close the script tag it is embedded in", () => {
    const out = serializeJsonLd({ headline: "</script><img onerror=alert(1)>" });
    expect(out).not.toContain("</script>");
    expect(out).not.toContain("<img");
    // Still valid JSON, and still the original string once parsed.
    expect(JSON.parse(out).headline).toBe("</script><img onerror=alert(1)>");
  });
});
