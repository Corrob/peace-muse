import type { MetadataRoute } from "next";
import { ESSAYS, REVIEWED } from "@/lib/essays";

const BASE = "https://peacemuse.org";
// Static site with no dates on the pages, so the sitemap carries the only
// freshness signal. Tied to the essays' review date rather than build time,
// which would claim a change on every deploy.
const UPDATED = new Date(REVIEWED);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE, lastModified: UPDATED, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/read`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.9 },
    ...ESSAYS.map((e) => ({
      url: `${BASE}/read/${e.slug}`,
      lastModified: UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${BASE}/about`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.7 },
    // /practice is a stateful flow with nothing to index.
  ];
}
