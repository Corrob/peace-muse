import { describe, expect, it } from "vitest";
import { EMOTIONS, NEEDS } from "./content";
import { needPhrase } from "./phrasing";

/**
 * Every word on either wheel ends up in the same sentence, so the wheels
 * aren't free to name things however they like. These two guard the frame.
 */
describe("the sentence frame", () => {
  const feelings = [
    ...EMOTIONS.map((e) => e.name.toLowerCase()),
    ...EMOTIONS.flatMap((e) => e.specifics),
  ];
  // Family word first, then its three shades — the order of the wheel's rings.
  const needWords = NEEDS.flatMap((n) => [n.name.toLowerCase(), ...n.specifics]);

  // Participles read as an action in progress, not a feeling: "I feel
  // grieving" is the shape this catches.
  it("has no feeling word that breaks 'I feel …'", () => {
    const broken = feelings.filter(
      (f) => /ing$/.test(f) && !["loving", "nothing"].includes(f)
    );
    expect(broken).toEqual([]);
  });

  /**
   * Every word the needs wheel can produce, as the sentence will say it.
   * Spelled out rather than derived, so adding a word to the wheel fails here
   * until someone has read it back in the frame — which is the whole point.
   */
  it("says every need word the way 'I need …' takes it", () => {
    expect(needWords.map(needPhrase)).toEqual([
      "connection", "to be seen", "closeness", "warmth",
      "autonomy", "a choice", "space", "my own pace",
      "peace", "calm", "solid ground", "quiet",
      "clarity", "answers", "direction", "this to make sense",
      "honesty", "the truth", "this to be real", "trust",
      "to matter", "to count", "to be valued", "respect",
      "rest", "sleep", "food", "a pause",
      "lightness", "fun", "ease", "delight",
    ]);
  });
});
