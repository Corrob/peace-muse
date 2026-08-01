import { ImageResponse } from "next/og";
import MarkSvg from "@/components/MarkSvg";

/**
 * Share card for the site. Prerendered to a PNG at build time, so it costs
 * nothing at runtime and needs no external font or image.
 *
 * Satori supports a narrow subset of CSS: every element with more than one
 * child needs an explicit display, which is why the flex declarations below
 * look redundant.
 */

export const alt = "Peace Muse — Look · Let · Learn · Love";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 44,
          background: "#15131d",
          color: "#ece7f4",
        }}
      >
        <MarkSvg size={200} />
        <div style={{ display: "flex", fontSize: 68, letterSpacing: -1 }}>
          Understand a feeling. Take one kind step.
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#a89fbb", letterSpacing: 6 }}>
          LOOK · LET · LEARN · LOVE
        </div>
      </div>
    ),
    size,
  );
}
