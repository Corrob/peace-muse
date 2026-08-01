import type { Metadata } from "next";
import Practice from "@/components/Practice";

// The flow is a stateful screen with no prose in it — nothing to index, and
// left indexable it competed with the home page on the same title.
export const metadata: Metadata = {
  title: "Begin a turn — Peace Muse",
  robots: { index: false, follow: true },
};

export default function PracticePage() {
  return <Practice />;
}
