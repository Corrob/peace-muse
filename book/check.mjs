#!/usr/bin/env node
/**
 * Manuscript checks for book/.
 *
 * The verification convention this enforces is described in book/README.md.
 * Short version: docs/book-research.md's rule was that no unconfirmed figure
 * enters the manuscript. That rule is amended — the gate moves to the moment the
 * book leaves the repo — and the amendment is only safe if the gate is
 * mechanical. This is the machine.
 *
 *   node book/check.mjs            report + hard failures
 *   node book/check.mjs --ship     additionally fail on anything unresolved
 *
 * Reads only book/. Not part of `npm test`; the manuscript has no effect on the
 * app's build or tests (docs/book.md §9).
 */

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const BOOK = dirname(fileURLToPath(import.meta.url));
const ROOT = join(BOOK, "..");
const SHIP = process.argv.includes("--ship");

const SECTIONS = [
  ["front-matter", "Front matter", 3000],
  ["chapters", "Chapters", 35900],
  ["interstitials", "Interstitials", 1600],
  ["back-matter", "Back matter", 3500],
];

/* ------------------------------------------------------------------ rules */

/**
 * The must-not-say rules. Every `mns-` row in CLAIMS.md must appear here and
 * vice versa — the two drift otherwise, and a forbidden formulation that lost
 * its rule is worse than one that never had one.
 *
 * kind "pattern": a regex that fails the build.
 * kind "pair":    two patterns that must not co-occur in one file.
 * kind "manual":  cannot be mechanized. Reported every run so it is not
 *                 silently unenforced.
 */
const MUST_NOT_SAY = {
  "mns-grief-stages": {
    kind: "pattern",
    re: /stages of grief|grief has stages|the five stages|grief (?:has|follows|runs on) a (?:schedule|timeline|sequence)/i,
  },
  "mns-meaning-causes-recovery": {
    kind: "pattern",
    re: /meaning[-\s]making (?:causes|produces|leads to|drives|brings about) (?:recovery|healing|resolution)/i,
  },
  "mns-grief-counseling-harms": {
    kind: "pattern",
    re: /grief counsel(?:ing|lers?) (?:harms|hurts|is harmful|makes (?:it|things|people) worse)/i,
  },
  "mns-selfcompassion-grief": {
    kind: "pattern",
    re: /self[-\s]compassion (?:reduces|lowers|eases|shortens|relieves|lessens) grief/i,
  },
  "mns-holding-letting-go": {
    kind: "pattern",
    re: /letting go is (?:healthier|better)|holding on is (?:healthier|better)|healthier to let (?:go|them go)/i,
  },
  "mns-failed-the-practice": {
    kind: "pattern",
    re: /fail(?:ed|ing|s) (?:at )?the practice|not doing the practice (?:right|properly)/i,
    note: "Only the explicit phrasings are mechanizable. The tone version of this failure — a sentence that leaves a bereaved reader feeling they came up short — needs a human, and it is what the clinical reader is for.",
  },
  "mns-order-is-intervention": {
    kind: "pattern",
    re: /order is the intervention/i,
  },
  "mns-polyvagal": {
    kind: "pattern",
    re: /polyvagal|ventral vagal|vagal tone/i,
  },
  "mns-blend-resilience": {
    kind: "pair",
    a: /\b46\s?(?:%|per cent|percent)/i,
    b: /\b66\s?(?:%|per cent|percent)/i,
    why: "the 46% and ~66% resilience figures come from different analytic methods and must not appear as though they are commensurable",
  },
  "mns-sdt-laundering": {
    kind: "warn",
    re: /self[-\s]determination theory|\bSDT\b/i,
    why: "SDT may be named for the honest overlap only. Confirm the passage does not let its evidence appear to cover the eight needs families.",
  },
  "mns-inward-dangerous": {
    kind: "pattern",
    re: /turning inward is dangerous|attention to (?:the )?breath makes (?:it|things) worse|breath(?:ing)? (?:focus )?is (?:dangerous|unsafe)/i,
  },
  "mns-blog-grounding-figures": {
    kind: "manual",
    why: "The forbidden figures are wellness-blog numbers we deliberately did not record, so there is nothing to grep for. Any percentage attached to a grounding exercise needs a source checked by hand.",
  },
  "mns-clinical-claims": {
    kind: "pattern",
    re: /(?:treats?|cures?|heals?|treatment for|will fix)\s+(?:your\s+)?(?:depression|anxiety|trauma|PTSD|grief|panic)/i,
    note: "Fires on disclaimers as well as claims — deliberately. research.md §5 says make no clinical claims, so any sentence naming a condition and a cure gets looked at, and a legitimate disclaimer carries an explicit allowance.",
  },
};

/** Figures that mislead alone and are honest beside their companion. */
const PAIRED = [
  {
    id: "farias-split",
    trigger: /\b8\.3\s?%/,
    requires: /33\.2/,
    why: "the pooled 8.3% is nearly meaningless without the 3.7%-versus-33.2% split",
  },
  {
    id: "rockliff-pilot",
    trigger: /Rockliff/i,
    requires: /pilot/i,
    why: "Rockliff et al. is an explicitly labeled pilot and carries the entire backfire claim",
  },
  {
    id: "schleider-preprint",
    trigger: /0\.18|Schleider/i,
    requires: /preprint/i,
    why: "the dismantling study is a preprint and the book says so every time",
  },
  {
    id: "peakend-average",
    trigger: /\.581|peak[-\s]end/i,
    requires: /average/i,
    why: "peak-end is no more predictive than the episode's overall average, which is the caveat that makes the figure honest",
  },
  {
    id: "unlocatable-grief-trial",
    trigger: /0\.65/,
    requires: null,
    files: /19-/,
    why: "d = 0.65 in the grief chapter is the trial that could not be located. Treat as nonexistent",
  },
];

/* ---------------------------------------------------------------- reading */

const files = [];
for (const [dir, label] of SECTIONS) {
  const path = join(BOOK, dir);
  if (!existsSync(path)) continue;
  for (const name of readdirSync(path).filter((f) => f.endsWith(".md")).sort()) {
    const full = join(path, name);
    const raw = readFileSync(full, "utf8");
    files.push({ section: label, dir, name, full, raw, ...parse(raw) });
  }
}

function parse(raw) {
  const meta = {};
  const fm = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (fm) {
    for (const line of fm[1].split("\n")) {
      const m = line.match(/^([a-z_]+):\s*(.*)$/);
      if (m) meta[m[1]] = m[2].trim();
    }
  }
  const body = (fm ? raw.slice(fm[0].length) : raw)
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\[\[[^\]]*\]\]/g, "");
  const words = body.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
  return { meta, body, words };
}

/* ----------------------------------------------------------- claims file */

const claimsPath = join(BOOK, "CLAIMS.md");
const claims = new Map();
const mnsRows = new Set();
for (const line of readFileSync(claimsPath, "utf8").split("\n")) {
  const m = line.match(/^\|\s*`([a-z0-9-]+)`\s*\|\s*(?:`([a-z-]+)`)?/);
  if (!m) continue;
  if (m[1].startsWith("mns-")) mnsRows.add(m[1]);
  else if (m[2]) claims.set(m[1], m[2]);
}

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

/* integrity: the script and the manifest must describe the same rules */
for (const id of mnsRows) {
  if (!MUST_NOT_SAY[id]) err(`CLAIMS.md has must-not-say row \`${id}\` with no rule in check.mjs`);
}
for (const id of Object.keys(MUST_NOT_SAY)) {
  if (!mnsRows.has(id)) err(`check.mjs has rule \`${id}\` with no row in CLAIMS.md`);
}

/* ------------------------------------------------------------- the checks */

const allowed = [];
const markers = new Map();

for (const f of files) {
  const rel = relative(ROOT, f.full);
  const lines = f.raw.split("\n");

  for (const m of f.raw.matchAll(/\[\[VERIFY:([a-z0-9-]+)\]\]/g)) {
    const id = m[1];
    if (!claims.has(id)) err(`${rel}: marker [[VERIFY:${id}]] has no row in CLAIMS.md`);
    else if (claims.get(id) !== "metadata-only")
      warn(`${rel}: [[VERIFY:${id}]] marks a claim whose status is \`${claims.get(id)}\` — the marker can come out`);
    markers.set(id, (markers.get(id) ?? 0) + 1);
  }

  for (const [id, rule] of Object.entries(MUST_NOT_SAY)) {
    if (rule.kind === "pattern" || rule.kind === "warn") {
      lines.forEach((line, i) => {
        if (!rule.re.test(line)) return;
        const context = `${line}\n${lines[i - 1] ?? ""}`;
        if (new RegExp(`allow:${id}\\b`).test(context)) {
          allowed.push(`${rel}:${i + 1}  ${id}`);
          return;
        }
        const at = `${rel}:${i + 1}`;
        if (rule.kind === "warn") warn(`${at}: ${id} — ${rule.why}`);
        else err(`${at}: must-not-say \`${id}\` — "${line.trim().slice(0, 90)}"`);
      });
    }
    if (rule.kind === "pair" && rule.a.test(f.body) && rule.b.test(f.body)) {
      if (new RegExp(`allow:${id}\\b`).test(f.raw)) allowed.push(`${rel}  ${id}`);
      else err(`${rel}: must-not-say \`${id}\` — ${rule.why}`);
    }
  }

  for (const p of PAIRED) {
    if (p.files && !p.files.test(f.name)) continue;
    if (!p.trigger.test(f.body)) continue;
    if (p.requires && p.requires.test(f.body)) continue;
    warn(`${rel}: ${p.id} — ${p.why}`);
  }
}

/* ------------------------------------------------------------------ report */

const pad = (s, n) => String(s).padEnd(n);
const num = (s, n) => String(s).padStart(n);
let totalWords = 0;
let totalTarget = 0;

console.log("\n  MANUSCRIPT\n");
let section = "";
for (const f of files) {
  if (f.section !== section) {
    section = f.section;
    console.log(`  ${section}`);
  }
  const target = Number(f.meta.target || 0);
  totalWords += f.words;
  totalTarget += target;
  const pct = target ? Math.round((f.words / target) * 100) : 0;
  const bar = target && f.words ? ` ${pct}%` : "";
  const status = f.meta.status || "?";
  const mk = [...f.raw.matchAll(/\[\[VERIFY:[a-z0-9-]+\]\]/g)].length;
  console.log(
    `    ${pad(f.name.replace(/\.md$/, ""), 34)} ${num(f.words, 6)} /${num(target || "—", 6)}${pad(bar, 6)}  ${pad(status, 8)} ${mk ? `${mk} pending` : ""}`,
  );
}
console.log(`\n    ${pad("TOTAL", 34)} ${num(totalWords, 6)} /${num(totalTarget, 6)}  ${totalTarget ? Math.round((totalWords / totalTarget) * 100) + "%" : ""}\n`);

const byStatus = {};
for (const s of claims.values()) byStatus[s] = (byStatus[s] ?? 0) + 1;
console.log("  CLAIMS");
for (const [s, n] of Object.entries(byStatus).sort()) {
  console.log(`    ${pad(s, 18)} ${num(n, 4)}${s === "metadata-only" ? "   ← must reach 0 before print" : ""}`);
}
console.log(`    ${pad("must-not-say", 18)} ${num(mnsRows.size, 4)}`);
console.log(`\n    ${markers.size} distinct claim${markers.size === 1 ? "" : "s"} marked in the prose\n`);

const manual = Object.entries(MUST_NOT_SAY).filter(([, r]) => r.kind === "manual" || r.note);
if (manual.length) {
  console.log("  NOT MECHANIZABLE — these need a human every pass");
  for (const [id, r] of manual) console.log(`    ${id}: ${r.why || r.note}`);
  console.log("");
}

if (allowed.length) {
  console.log("  ALLOWANCES — a forbidden phrase appearing with an explicit exemption");
  for (const a of allowed) console.log(`    ${a}`);
  console.log("");
}

if (warnings.length) {
  console.log("  WARNINGS");
  for (const w of warnings) console.log(`    ${w}`);
  console.log("");
}

if (SHIP) {
  const pending = [...claims].filter(([, s]) => s === "metadata-only");
  if (pending.length)
    err(`--ship: ${pending.length} claim${pending.length === 1 ? "" : "s"} still \`metadata-only\`. Nothing prints until a human has read the sources: ${pending.slice(0, 6).map(([id]) => id).join(", ")}${pending.length > 6 ? ", …" : ""}`);
  if (markers.size) err(`--ship: ${markers.size} unresolved marker${markers.size === 1 ? "" : "s"} in the prose`);
  const stubs = files.filter((f) => (f.meta.status || "stub") === "stub");
  if (stubs.length) err(`--ship: ${stubs.length} file${stubs.length === 1 ? "" : "s"} still status: stub`);
}

if (errors.length) {
  console.log("  FAILURES");
  for (const e of errors) console.log(`    ${e}`);
  console.log("");
  process.exit(1);
}
console.log(`  ok${SHIP ? " — clear to print" : ""}\n`);
