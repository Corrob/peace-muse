/**
 * Structured data is injected with dangerouslySetInnerHTML, so the one thing
 * that must not survive serialization is a closing script tag. Today every
 * value comes from static content in this repo, but an essay title containing
 * "</script>" would otherwise break out of the block.
 */
export const serializeJsonLd = (data: unknown): string =>
  JSON.stringify(data).replace(/</g, "\\u003c");
