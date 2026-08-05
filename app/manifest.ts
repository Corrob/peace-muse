import type { MetadataRoute } from "next";

/**
 * The manifest exists for one reason: distress does not arrive with a browser
 * tab already open. An icon on a home screen is the difference between
 * remembering a URL at 2am and tapping a familiar mark, so `start_url` is the
 * practice itself — not the front door. Someone who installed this did it to
 * take a turn.
 *
 * There is no backend, so an installed copy is a fully working copy.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Peace Muse — Look · Let · Learn · Love",
    short_name: "Peace Muse",
    description:
      "A quiet practice for understanding a feeling and taking one kind step. Free, private, nothing saved or sent.",
    start_url: "/practice",
    scope: "/",
    display: "standalone",
    // The site has one palette; the shell should be dark from the first frame
    // rather than flashing white while the app boots.
    background_color: "#15131d",
    theme_color: "#15131d",
    categories: ["health", "lifestyle"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      // Android crops to its own shape, so this one carries the padding.
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Take a turn", url: "/practice" },
      { name: "Read", url: "/read" },
    ],
  };
}
