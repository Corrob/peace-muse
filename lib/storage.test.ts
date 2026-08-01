import { describe, expect, it } from "vitest";
import { planText } from "./storage";

describe("planText", () => {
  it("builds the if-then from a chip cue and an offered step", () => {
    expect(planText("my jaw clenches", "take a short walk where I pick every turn")).toBe(
      "If my jaw clenches, then I will take a short walk where I pick every turn."
    );
  });

  it("mends a cue and a step that were typed as whole sentences", () => {
    expect(planText("When I get home.", "Text Sam and ask if he's free.")).toBe(
      "If I get home, then I will text Sam and ask if he's free."
    );
  });

  it("stands the step on its own when there's no cue", () => {
    expect(planText(undefined, "text Sam and ask if he's free")).toBe(
      "Text Sam and ask if he's free."
    );
  });

  it("says nothing at all when there's no step", () => {
    // The return screen has its own "— (none named)" for this.
    expect(planText("my jaw clenches", "")).toBe("");
    expect(planText("", "")).toBe("");
  });
});
