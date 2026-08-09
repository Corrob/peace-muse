import { describe, expect, it } from "vitest";
import { INTENSITY_STATES, INTENSITY_SCALE, intensityState } from "./content";

/**
 * The five states are read back in sentences and compared as numbers, so both
 * halves have to hold: the words have to fit the frame, and the values have to
 * stay a contiguous 1..N with N matching what gets stamped on every log row.
 *
 * The band thresholds in Practice.tsx (>= 4 high, <= 2 low) and the pre/post
 * gate in plan.md (>= 0.5) are both written against this range. Changing the
 * number of states without revisiting those is the mistake this guards.
 */
describe("the intensity states", () => {
  it("runs 1..N with no gaps and no repeats", () => {
    expect(INTENSITY_STATES.map((s) => s.value)).toEqual([1, 2, 3, 4, 5]);
  });

  it("stamps the log with the range it actually offers", () => {
    expect(INTENSITY_SCALE).toBe(INTENSITY_STATES.length);
  });

  /**
   * Both ends of the turn read the label back mid-sentence — "resentful was
   * *strong*", "still *clearly here*" — so a label that starts with a capital
   * or ends in punctuation would show up in the middle of a line.
   */
  it("has labels that read inside a sentence", () => {
    for (const s of INTENSITY_STATES) {
      expect(s.label.toLowerCase()).not.toMatch(/[.!?]$/);
      expect(s.label.trim()).toBe(s.label);
      expect(s.detail.trim()).toBe(s.detail);
    }
  });

  it("keeps every state distinct in both words", () => {
    expect(new Set(INTENSITY_STATES.map((s) => s.label)).size).toBe(5);
    expect(new Set(INTENSITY_STATES.map((s) => s.detail)).size).toBe(5);
  });

  it("finds the state for every offered value", () => {
    for (const s of INTENSITY_STATES) {
      expect(intensityState(s.value)).toBe(s);
    }
  });

  /**
   * Unreachable in the app — nothing persists an intensity across sessions, so
   * a stale 1–10 reading can't arrive here — but the render path needs a word
   * rather than a crash if that ever stops being true.
   */
  it("falls back to the middle state rather than throwing", () => {
    expect(intensityState(8).value).toBe(3);
    expect(intensityState(0).value).toBe(3);
  });
});
