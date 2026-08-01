import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import MarkSvg from "@/components/MarkSvg";
import { ESSAYS, getEssay } from "@/lib/essays";

/** One share card per essay, prerendered — the step's color does the work. */

export const alt = "Peace Muse";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return ESSAYS.map((e) => ({ slug: e.slug }));
}

export default async function EssayOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const essay = getEssay(slug);
  // The page 404s for an unknown slug, so its share card has to as well —
  // otherwise a card exists for an essay that doesn't.
  if (!essay) notFound();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#15131d",
          color: "#ece7f4",
          borderTop: `16px solid ${essay.color}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: 11,
              background: essay.color,
            }}
          />
          <div style={{ display: "flex", fontSize: 30, color: "#a89fbb", letterSpacing: 6 }}>
            {essay.word.toUpperCase()}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 66, lineHeight: 1.15, letterSpacing: -1 }}>
          {essay.title}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", fontSize: 28, color: "#a89fbb" }}>
            peacemuse.org · {essay.minutes} min read
          </div>
          <MarkSvg size={72} />
        </div>
      </div>
    ),
    size,
  );
}
