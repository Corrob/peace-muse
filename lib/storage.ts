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
 */
export function markLastAnswered(): void {
  const last = loadLast();
  if (!last || last.answered) return;
  saveLast({ ...last, answered: true });
}

export function calendarLink(text: string): string {
  const base = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=";
  return (
    base +
    encodeURIComponent("Peace Muse step: " + text) +
    "&details=" +
    encodeURIComponent("A small step toward what you need.")
  );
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
  need: string;
  needShade: string | null;
  /** "self" | "other" | "body" | "own" — direction of the chosen step. */
  action: string;
  wroteObservation: boolean;
  usedFriendDoor: boolean;
  weather: string | null;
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

/** Patch the most recent entry — the weather read comes after the turn is saved. */
export function amendLastLog(patch: Partial<TurnLog>): void {
  if (typeof window === "undefined") return;
  const all = readLog();
  if (!all.length) return;
  all[all.length - 1] = { ...all[all.length - 1], ...patch };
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
    "at", "seconds", "path", "emotion", "shade", "intensity",
    "need", "needShade", "action", "wroteObservation", "usedFriendDoor", "weather",
  ];
  return [
    cols.join("\t"),
    ...rows.map((r) => cols.map((c) => (r[c] === null ? "" : String(r[c]))).join("\t")),
  ].join("\n");
}
