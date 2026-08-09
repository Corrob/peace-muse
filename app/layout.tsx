import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Peace Muse — Look · Let · Learn · Love",
  description:
    "A quiet practice for understanding a feeling and taking one kind step. Free, private, nothing saved or sent.",
  metadataBase: new URL("https://peacemuse.org"),
  openGraph: {
    title: "Peace Muse",
    description: "Understand a feeling. Take one kind step.",
    type: "website",
  },
  // The share card is the distribution channel for a page you send to a friend
  // having a hard day, so it gets the large format.
  twitter: { card: "summary_large_image" },
  // iOS ignores the manifest's icons and wants its own, opaque and square.
  //
  // `icon` has to be named here even though `app/icon.svg` exists: declaring
  // this field at all replaces Next's file convention rather than adding to it,
  // so listing only `apple` silently dropped the <link rel="icon"> and every
  // browser fell back to /favicon.ico, which this app doesn't serve. That is
  // how the tab lost its mark. Adding an icon here means adding it to this
  // object too.
  icons: { icon: "/icon.svg", apple: "/apple-touch-icon.png" },
  // Added to a home screen on iOS, it opens as its own window rather than in a
  // browser with a URL bar — see app/manifest.ts for why that matters here.
  appleWebApp: { capable: true, title: "Peace Muse", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  themeColor: "#15131d",
  // Declared in the head so the browser paints its own surfaces dark from the
  // first frame, rather than waiting on the stylesheet. The site has one palette.
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
