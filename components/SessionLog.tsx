"use client";

import { useEffect, useState } from "react";
import { readLog, clearLog, logAsText } from "@/lib/storage";

/**
 * Trial instrument. The log never leaves the device unless the person here
 * chooses to copy it and send it — which is why it can exist without
 * contradicting "nothing saved or sent".
 */
export default function SessionLog() {
  const [count, setCount] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCount(readLog().length);
  }, []);

  // Nothing recorded yet (or still reading) — say nothing.
  if (!count) return null;

  return (
    <div style={{ marginTop: 18 }}>
      <p style={{ margin: "0 0 12px" }}>
        This browser has recorded <strong>{count}</strong>{" "}
        {count === 1 ? "turn" : "turns"} — the feeling and need you chose, how strong
        it was at the start and at the end, how long it took, and whether your plan
        happened. No words you wrote are in it. If you&rsquo;re helping trial Peace
        Muse, copy it and send it over.
      </p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <button
          className="btn btn-ghost"
          onClick={() => {
            navigator.clipboard?.writeText(logAsText()).then(() => setCopied(true));
          }}
        >
          {copied ? "Copied ✓" : "Copy my session log"}
        </button>
        <button
          className="btn btn-ghost"
          onClick={() => {
            clearLog();
            setCount(0);
          }}
        >
          Delete it
        </button>
      </div>
    </div>
  );
}
