import { describe, expect, it } from "vitest";
import { CUES, NEEDS } from "./content";
import {
  actionPhrase,
  cueClause,
  needPhrase,
  observationClause,
} from "./phrasing";

describe("observationClause", () => {
  it("lowercases a common opener, so the clause runs on from 'When'", () => {
    expect(observationClause("My mom turned off the nightlight")).toBe(
      "my mom turned off the nightlight"
    );
    expect(observationClause("They said the report was late")).toBe(
      "they said the report was late"
    );
  });

  it("leaves a name capitalised — a wrong guess reads as an insult", () => {
    expect(observationClause("Sarah said the report was late")).toBe(
      "Sarah said the report was late"
    );
  });

  it("keeps 'I' as 'I'", () => {
    expect(observationClause("I heard the door")).toBe("I heard the door");
  });

  it("drops the full stop people type at the end", () => {
    expect(observationClause("She said nothing.  ")).toBe("she said nothing");
    expect(observationClause("no one called,")).toBe("no one called");
  });

  it("keeps a question mark, which was part of what was said", () => {
    expect(observationClause("He asked why I was late?")).toBe(
      "he asked why I was late?"
    );
  });

  it("drops a leading 'when', so the sentence doesn't say it twice", () => {
    expect(observationClause("When my mom turned it off")).toBe(
      "my mom turned it off"
    );
    expect(observationClause("If they don't reply")).toBe("they don't reply");
  });

  it("looks past an opening quote to find the first word", () => {
    expect(observationClause("“They said it was fine.”")).toBe(
      "“they said it was fine.”"
    );
  });

  it("survives an empty observation", () => {
    expect(observationClause("   ")).toBe("");
  });
});

describe("needPhrase", () => {
  it("gives the bare wheel labels their grammar back", () => {
    expect(needPhrase("seen")).toBe("to be seen");
    expect(needPhrase("mattering")).toBe("to matter");
    expect(needPhrase("ground")).toBe("solid ground");
  });

  it("leaves words that already stand up alone", () => {
    expect(needPhrase("closeness")).toBe("closeness");
    expect(needPhrase("to count")).toBe("to count");
  });
});

describe("cueClause", () => {
  it("leaves the offered cues exactly as they are", () => {
    for (const cue of Object.values(CUES).flat()) {
      expect(cueClause(cue)).toBe(cue);
    }
  });

  it("drops the 'When' people type, so the plan doesn't say 'If When…'", () => {
    expect(cueClause("When I get home.")).toBe("I get home");
    expect(cueClause("If the heaviness comes back")).toBe(
      "the heaviness comes back"
    );
  });

  it("lowercases a common opener", () => {
    expect(cueClause("My alarm goes off")).toBe("my alarm goes off");
  });
});

describe("actionPhrase", () => {
  it("takes the capital off, because a verb follows 'then I will'", () => {
    expect(actionPhrase("Text Sam and ask if he's free.")).toBe(
      "text Sam and ask if he's free"
    );
  });

  it("leaves the offered steps untouched — they're already in that form", () => {
    for (const step of NEEDS.flatMap((n) => n.actions).map((a) => a.me)) {
      expect(actionPhrase(step)).toBe(step);
    }
  });

  it("survives an empty step", () => {
    expect(actionPhrase("  ")).toBe("");
  });
});
