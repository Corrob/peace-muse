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
};

export const viewport: Viewport = {
  themeColor: "#15131d",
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
