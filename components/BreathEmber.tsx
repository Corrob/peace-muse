"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./BreathEmber.module.css";

/**
 * In, then out, with no holds — and the out longer than the in.
 *
 * The long exhale is the part with the evidence behind it: slow breathing at
 * roughly six breaths a minute, with the out-breath longer than the in, is what
 * the paced-breathing work actually tests. Holds belong to box breathing, which
 * is a different protocol with a thinner result, and they cost something here —
 * a held breath is one more instruction to follow at the moment someone has the
 * least attention to give. The in-flow copy in `content.ts` already describes
 * the breath without them ("in for four… and out for seven").
 *
 * 4s in + 6s out = a 10s cycle, six breaths a minute.
 *
 * These numbers drive the circle *and* the words. They used to be declared
 * twice — a 11.4s chain of timeouts against an 11s CSS animation — so the word
 * and the circle drifted apart by 400ms per cycle and were visibly contradicting
 * each other within a minute. That is why the animation is built here rather
 * than in the stylesheet, and why each word is scheduled off the animation's own
 * clock instead of off the previous timeout.
 */
const IN_MS = 4000;
const OUT_MS = 6000;
const CYCLE = IN_MS + OUT_MS;

const IN_WORD = "breathe in…";
const OUT_WORD = "let it out, slower…";

export default function BreathEmber() {
  const [word, setWord] = useState(IN_WORD);
  const ember = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setWord("breathe slowly, in… and out…");
      return;
    }

    const el = ember.current;
    if (!el) return;

    // One explicit keyframe, at full size. The start and end are left implicit
    // so they resolve to the element's own computed transform — the resting
    // scale stays declared once, in the stylesheet, and can't drift from a
    // copy here the way the timings used to.
    const anim = el.animate(
      [{ transform: "scale(1)", offset: IN_MS / CYCLE }],
      { duration: CYCLE, iterations: Infinity, easing: "ease-in-out" }
    );

    // Each word is scheduled from the animation's clock, not from the last
    // timeout, so a late frame corrects itself instead of accumulating.
    let timer: ReturnType<typeof setTimeout>;
    const follow = () => {
      const t = Number(anim.currentTime ?? 0) % CYCLE;
      const inhaling = t < IN_MS;
      setWord(inhaling ? IN_WORD : OUT_WORD);
      const untilNext = (inhaling ? IN_MS : CYCLE) - t;
      timer = setTimeout(follow, untilNext + 16);
    };
    follow();

    return () => {
      clearTimeout(timer);
      anim.cancel();
    };
  }, []);

  return (
    <div className={styles.wrap}>
      <div ref={ember} className={styles.ember} aria-hidden="true" />
      <div className={styles.word} aria-live="polite">
        {word}
      </div>
    </div>
  );
}
