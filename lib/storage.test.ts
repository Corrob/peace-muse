import { describe, expect, it } from "vitest";
import { icsFor, planText, turnAsText } from "./storage";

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

describe("icsFor", () => {
  const plan = "If my jaw clenches, then I will take a short walk.";
  // Late evening, so the "tomorrow" the event lands on is a real question.
  const now = new Date("2026-08-05T22:40:00.000Z");
  const ics = icsFor(plan, now);

  it("is one all-day event on the following day, and never a recurring ping", () => {
    const day = new Date(now.getTime());
    day.setDate(day.getDate() + 1);
    const stamp = (d: Date) =>
      `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
    const after = new Date(day.getTime());
    after.setDate(after.getDate() + 1);

    expect(ics).toContain(`DTSTART;VALUE=DATE:${stamp(day)}`);
    expect(ics).toContain(`DTEND;VALUE=DATE:${stamp(after)}`);
    // No invented clock time, and nothing that comes back on its own.
    expect(ics).not.toContain("RRULE");
    expect(ics).not.toContain("VALARM");
  });

  it("carries the whole if-then as the title, not a bare errand", () => {
    // Escaped and folded, so read it back the way a calendar would.
    const unfolded = ics.replace(/\r\n /g, "");
    expect(unfolded).toContain("SUMMARY:If my jaw clenches\\, then I will take a short walk.");
  });

  it("points home, where an unanswered plan raises the check-in by itself", () => {
    expect(ics).toContain("URL:https://peacemuse.org/practice");
  });

  it("folds every line to 75 octets, as RFC 5545 requires", () => {
    const long =
      "If I notice my chest tighten during Thursday's standup, then I will take one slow breath before I reply to anyone.";
    for (const line of icsFor(long, now).split("\r\n")) {
      expect(line.length).toBeLessThanOrEqual(75);
    }
  });

  it("escapes the characters that would otherwise break the file", () => {
    const unfolded = icsFor("Semis; commas, and a back\\slash", now).replace(/\r\n /g, "");
    expect(unfolded).toContain("SUMMARY:Semis\\; commas\\, and a back\\\\slash");
  });

  it("ends properly, so calendars will open it at all", () => {
    expect(ics.startsWith("BEGIN:VCALENDAR\r\n")).toBe(true);
    expect(ics.endsWith("END:VCALENDAR\r\n")).toBe(true);
  });
});

describe("turnAsText", () => {
  const when = new Date("2026-08-05T22:40:00.000Z");

  it("keeps the sentence and the plan together, so the turn is showable", () => {
    const text = turnAsText(
      "I feel dismissed, because I need to be heard.",
      "If my jaw clenches, then I will take a short walk.",
      when
    );
    expect(text).toContain("I feel dismissed, because I need to be heard.");
    expect(text).toContain("My plan:");
    expect(text).toContain("If my jaw clenches, then I will take a short walk.");
    expect(text).toContain("peacemuse.org");
  });

  it("leaves out the plan heading when there is no plan to head", () => {
    const text = turnAsText("A moment of feeling grateful.", "", when);
    expect(text).not.toContain("My plan:");
    expect(text).toContain("A moment of feeling grateful.");
  });
});
