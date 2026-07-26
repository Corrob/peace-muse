"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./BreathEmber.module.css";

const PHASES: [string, number][] = [
  ["breathe in…", 4000],
  ["hold", 1200],
  ["let it out, slower…", 5000],
  ["rest", 1200],
];

export default function BreathEmber() {
  const [word, setWord] = useState(PHASES[0][0]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setWord("breathe slowly, in… and out…");
      return;
    }
    let i = 0;
    const tick = () => {
      setWord(PHASES[i][0]);
      const d = PHASES[i][1];
      i = (i + 1) % PHASES.length;
      timer.current = setTimeout(tick, d);
    };
    tick();
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return (
    <div className={styles.wrap}>
      <div className={styles.ember} aria-hidden="true" />
      <div className={styles.word} aria-live="polite">
        {word}
      </div>
    </div>
  );
}
