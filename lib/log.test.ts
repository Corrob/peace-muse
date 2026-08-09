import { beforeAll, describe, expect, it } from "vitest";
import { logAsText, logTurn, clearLog, TurnLog } from "./storage";

/**
 * `storage.ts` no-ops without a window, and the suite runs in plain node. A
 * six-line map is enough to exercise the read/write path and is cheaper than
 * pulling in jsdom for one file — nothing here needs a DOM, only a place to put
 * strings.
 */
beforeAll(() => {
  const mem = new Map<string, string>();
  (globalThis as unknown as { window: unknown }).window = {
    localStorage: {
      getItem: (k: string) => mem.get(k) ?? null,
      setItem: (k: string, v: string) => void mem.set(k, v),
      removeItem: (k: string) => void mem.delete(k),
    },
  };
});

/**
 * The log is exported by hand-maintained column list, and three fields have
 * been added to `TurnLog` without the compiler having any opinion about whether
 * the export carries them — a field that never reaches the spreadsheet is
 * invisible until someone goes looking for a column that was never there.
 *
 * This row is the guard. It is typed as a complete `TurnLog`, so leaving a new
 * field out of it fails to compile, and the assertion then fails until the
 * field is added to `logAsText`'s columns too.
 */
const FULL_ROW: TurnLog = {
  at: "2026-01-01T00:00:00.000Z",
  seconds: 90,
  path: "standard",
  emotion: "anger",
  shade: "resentful",
  intensity: 4,
  scale: 5,
  need: "autonomy",
  needShade: "space",
  action: "self",
  wroteObservation: true,
  usedFriendDoor: false,
  unmeetable: false,
  intensityEnd: 2,
  weather: "lighter",
  planSpecific: true,
  revisit: false,
  doneNow: false,
  planHappened: null,
};

describe("the exported log", () => {
  it("carries every field a turn records", () => {
    const header = logAsText().split("\n")[0].split("\t");
    expect([...header].sort()).toEqual(Object.keys(FULL_ROW).sort());
  });

  it("writes a row in the header's order, with nulls left blank", () => {
    clearLog();
    logTurn(FULL_ROW);
    const [header, row] = logAsText().split("\n");
    const cells = row.split("\t");
    const at = (k: keyof TurnLog) => cells[header.split("\t").indexOf(k)];

    expect(at("emotion")).toBe("anger");
    expect(at("intensity")).toBe("4");
    expect(at("scale")).toBe("5");
    expect(at("doneNow")).toBe("false");
    // Null is "not asked", and must not arrive in a spreadsheet as the string
    // "null" — which sorts and filters as a value rather than as an absence.
    expect(at("planHappened")).toBe("");
    clearLog();
  });

  /**
   * A step taken inside the session sets `planHappened` at once. The two have
   * to stay separable, because plan.md's week-4 gate counts only turns where
   * `doneNow` is false — pooling them would raise the number and measure less.
   */
  it("keeps a step done in-session distinguishable from a plan kept later", () => {
    clearLog();
    logTurn({ ...FULL_ROW, doneNow: true, planHappened: true });
    logTurn({ ...FULL_ROW, at: "2026-01-02T00:00:00.000Z", doneNow: false, planHappened: true });
    const [header, ...rows] = logAsText().split("\n");
    const i = header.split("\t").indexOf("doneNow");
    expect(rows.map((r) => r.split("\t")[i])).toEqual(["true", "false"]);
    clearLog();
  });
});
