"use client";

// The only persistence: the last completed turn, stored on the user's own device.
// Powers the return-visit "did you take it?" accountability loop.

import { actionPhrase, cueClause } from "./phrasing";

export interface LastTurn {
  emotion: string;
  need: string;
  actionText: string;
  /** The sharper word chosen on the needs ring's inner layer, if any. */
  needSpecific?: string;
  /** The "if" half of the implementation intention. Absent on turns saved before plans existed. */
  cue?: string;
  /** Set once the check-in has been shown and dealt with — one ask per plan. */
  answered?: boolean;
  /**
   * The `at` of this turn's log row, so the check-in answer can be written back
   * to the turn that produced the plan. Absent on turns saved before the log
   * carried the answer.
   */
  logAt?: string;
  when: number;
}

/**
 * Render a turn as an implementation intention. `action` is the first-person
 * form. Falls back to the bare step for turns saved before plans existed.
 */
export function planText(cue: string | undefined, action: string): string {
  const a = actionPhrase(action);
  const c = cueClause(cue || "");
  if (!c) return a ? a.charAt(0).toUpperCase() + a.slice(1) + "." : "";
  return a ? `If ${c}, then I will ${a}.` : "";
}

const KEY = "peacemuse:last";

export function loadLast(): LastTurn | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as LastTurn) : null;
  } catch {
    return null;
  }
}

export function saveLast(turn: LastTurn): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(turn));
  } catch {
    /* private browsing / disabled storage — degrade silently */
  }
}

/**
 * Retire the check-in for the stored turn. Asking "did it happen?" again on a
 * later visit, about a plan already accounted for, just nags.
 *
 * Pass `happened` when the person actually answered, and the yes/no lands on the
 * log row for the turn that made the plan — per research.md §1.7 the action plan
 * is the only component that moved symptoms at follow-up, so whether it happened
 * is the most important thing the log can carry. Simply moving on retires the
 * question without recording an answer we didn't get.
 */
export function markLastAnswered(happened?: boolean): void {
  const last = loadLast();
  if (!last || last.answered) return;
  if (typeof happened === "boolean" && last.logAt) {
    amendLogAt(last.logAt, { planHappened: happened });
  }
  saveLast({ ...last, answered: true });
}

/* ---------------------------------------------------------------
   Carrying the plan out of the session.
   --------------------------------------------------------------- */

/** RFC 5545 §3.3.11 — escape, then fold to 75 octets with CRLF + space. */
function icsLine(name: string, value: string): string {
  const escaped = value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
  const line = `${name}:${escaped}`;
  const out: string[] = [];
  let rest = line;
  while (rest.length > 75) {
    out.push(rest.slice(0, 75));
    rest = " " + rest.slice(75);
  }
  out.push(rest);
  return out.join("\r\n");
}

const stampUTC = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const dateOnly = (d: Date) =>
  `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;

/**
 * The plan as a single calendar event.
 *
 * The whole if-then is the event's title, so what surfaces later is the plan
 * itself rather than a bare errand — the implementation-intention literature
 * finds larger effects for plans anchored to their cue, which makes the reminder
 * text part of the intervention rather than decoration. It is one all-day event
 * on the following day: no invented clock time the person never chose, no
 * recurrence, no daily ping. The link goes back to the practice, where an
 * unanswered plan raises the check-in on its own.
 */
export function icsFor(plan: string, now: Date): string {
  const day = new Date(now.getTime());
  day.setDate(day.getDate() + 1);
  const end = new Date(day.getTime());
  end.setDate(end.getDate() + 1);
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Peace Muse//Practice//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    icsLine("UID", `peacemuse-${now.getTime()}@peacemuse.org`),
    icsLine("DTSTAMP", stampUTC(now)),
    `DTSTART;VALUE=DATE:${dateOnly(day)}`,
    `DTEND;VALUE=DATE:${dateOnly(end)}`,
    icsLine("SUMMARY", plan),
    icsLine(
      "DESCRIPTION",
      `${plan}\n\nOne kind step, from a turn at Peace Muse. When it happens — or if it doesn't — you can come back and say so: https://peacemuse.org/practice`
    ),
    icsLine("URL", "https://peacemuse.org/practice"),
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

/**
 * The turn as plain text, so it survives the tab closing and can be shown to
 * the one person someone might want to show it to. Kept here rather than built
 * in the close screen so the copy and the card can't drift.
 */
export function turnAsText(sentence: string, plan: string, when: Date): string {
  const day = when.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  return [
    `Peace Muse — a turn on ${day}`,
    "",
    sentence,
    ...(plan ? ["", "My plan:", plan] : []),
    "",
    "Look · Let · Learn · Love — peacemuse.org",
    "",
  ].join("\n");
}

/* ---------------------------------------------------------------
   Trial log — structured only, never words.
   Deliberately excludes the observation, the custom step, the cue
   text and the friend-framing words, so the log can be shared with
   a researcher without ever carrying what someone wrote.
   --------------------------------------------------------------- */

export interface TurnLog {
  at: string;          // ISO timestamp
  seconds: number;     // how long the turn took
  path: "standard" | "savor";
  emotion: string;
  shade: string | null;
  intensity: number | null;
  /**
   * Which intensity scale the two readings above are on. Turns logged before
   * the five named states replaced the 1–10 slider carry no `scale` at all, so
   * a missing value means "the old 1–10 one" and the two must not be pooled.
   * Optional rather than required precisely because `readLog` casts stored JSON
   * without validating it: typing this as always-present would be a lie about
   * every row written before the change.
   */
  scale?: number;
  need: string;
  needShade: string | null;
  /** "self" | "other" | "body" | "own" — direction of the chosen step. */
  action: string;
  wroteObservation: boolean;
  usedFriendDoor: boolean;
  /**
   * Whether they said the need couldn't be met, and took the tending door at
   * Love instead of a step toward it. Logged for the same reason as the friend
   * door: it is a screen written from a design argument rather than from
   * evidence, and without a denominator we cannot tell whether anyone needs it.
   */
  unmeetable: boolean;
  /**
   * The same five-state item as `intensity`, asked once more before the warm close, so
   * every finished turn carries a within-person pre/post pair rather than two
   * readings on scales that can't be subtracted.
   */
  intensityEnd: number | null;
  /** lighter / same / heavier — read off the delta, not asked separately. */
  weather: string | null;
  /** Whether the plan named both a moment and a step (research.md §3.3). */
  planSpecific: boolean;
  /** Whether this turn began from a return check-in rather than cold. */
  revisit: boolean;
  /**
   * Whether the step was taken inside the session rather than planned for
   * later. Kept apart from `planHappened` on purpose: a step done here is a
   * good outcome but not evidence about whether plans survive the walk home,
   * which is what the week-4 gate in plan.md is asking.
   */
  doneNow: boolean;
  /** Filled in later, by the check-in on a return visit. Null until answered. */
  planHappened: boolean | null;
}

const LOG_KEY = "peacemuse:log";
const LOG_CAP = 100;

export function readLog(): TurnLog[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOG_KEY);
    return raw ? (JSON.parse(raw) as TurnLog[]) : [];
  } catch {
    return [];
  }
}

function writeLog(entries: TurnLog[]): void {
  try {
    window.localStorage.setItem(LOG_KEY, JSON.stringify(entries.slice(-LOG_CAP)));
  } catch {
    /* private browsing — the practice still works, we just keep no log */
  }
}

export function logTurn(entry: TurnLog): void {
  if (typeof window === "undefined") return;
  writeLog([...readLog(), entry]);
}

/** Patch the most recent entry — the closing read comes after the turn is saved. */
export function amendLastLog(patch: Partial<TurnLog>): void {
  if (typeof window === "undefined") return;
  const all = readLog();
  if (!all.length) return;
  all[all.length - 1] = { ...all[all.length - 1], ...patch };
  writeLog(all);
}

/**
 * Patch one entry by timestamp. The check-in answer arrives days later, with
 * other turns possibly logged in between, so it can't just amend the last row.
 */
export function amendLogAt(at: string, patch: Partial<TurnLog>): void {
  if (typeof window === "undefined") return;
  const all = readLog();
  const i = all.findIndex((r) => r.at === at);
  if (i === -1) return;
  all[i] = { ...all[i], ...patch };
  writeLog(all);
}

export function clearLog(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(LOG_KEY);
  } catch {
    /* nothing to do */
  }
}

/** Tab-separated, so it can be pasted straight into a spreadsheet. */
export function logAsText(): string {
  const rows = readLog();
  const cols: (keyof TurnLog)[] = [
    "at", "seconds", "path", "emotion", "shade", "intensity", "scale",
    "need", "needShade", "action", "wroteObservation", "usedFriendDoor",
    "unmeetable", "intensityEnd", "weather", "planSpecific", "revisit", "doneNow",
    "planHappened",
  ];
  return [
    // Turns logged before a column existed leave it blank rather than "undefined".
    cols.join("\t"),
    ...rows.map((r) =>
      cols.map((c) => (r[c] === null || r[c] === undefined ? "" : String(r[c]))).join("\t")
    ),
  ].join("\n");
}
