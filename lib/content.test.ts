import { describe, expect, it } from "vitest";
import {
  EMOTIONS,
  NEEDS,
  SHADE_SOOTHE,
  TENDING_ACTIONS,
  readsAsNegation,
} from "./content";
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

/**
 * Shame shares the Hurt family on the wheel and does not share its soothing
 * copy — hurt is about being valued less than you thought, shame is a verdict
 * on the whole self, and the words that answer one leave the other standing.
 * If the shade is ever renamed on the wheel, the override silently stops
 * firing, so this pins the two together.
 */
describe("shame's own words", () => {
  it("keys every shade override to a shade that exists on the wheel", () => {
    const shades = EMOTIONS.flatMap((e) => e.specifics);
    expect(Object.keys(SHADE_SOOTHE).filter((k) => !shades.includes(k))).toEqual(
      []
    );
  });

  it("still covers shame", () => {
    expect(SHADE_SOOTHE.ashamed?.lines.length).toBe(3);
  });
});

/**
 * The step offered when the need can't be met. It has to survive the same
 * sentence frame as every other action — it lands in "then I will …" exactly
 * as the need's own actions do.
 */
describe("the can't-be-met actions", () => {
  it("offers one of each direction", () => {
    expect(TENDING_ACTIONS.map((a) => a.dir).sort()).toEqual([
      "body",
      "other",
      "self",
    ]);
  });

  it("reads as a first-person step after 'then I will'", () => {
    for (const a of TENDING_ACTIONS) {
      expect(a.me[0]).toBe(a.me[0].toLowerCase());
      expect(a.me).not.toMatch(/[.!?]$/);
    }
  });

  // The whole point of this door is that it doesn't aim at the need. A plan
  // shaped as a prohibition would also defeat it — see readsAsNegation.
  it("names something to do, not something to stop", () => {
    expect(TENDING_ACTIONS.filter((a) => readsAsNegation(a.me))).toEqual([]);
  });
});

describe("plans shaped as prohibitions", () => {
  it("catches the ways people write a don't", () => {
    for (const s of [
      "don't check my phone",
      "stop replaying it",
      "avoid the group chat",
      "never reply that fast again",
      "do not send it",
    ]) {
      expect(readsAsNegation(s)).toBe(true);
    }
  });

  it("leaves ordinary steps alone", () => {
    for (const s of [
      "text Sam and ask if he's free Thursday",
      "go for a walk after dinner",
      "write down the one question I need answered",
      "put my phone in the other room",
    ]) {
      expect(readsAsNegation(s)).toBe(false);
    }
  });
});
