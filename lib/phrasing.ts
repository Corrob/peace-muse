// The seam between the words people choose and the sentences we put them in.
//
//   "When {obs}, I feel {feeling}, because I need {need}."
//   "If {cue}, then I will {action}."
//
// The wheels want short labels ("seen", "ground") and people type whole
// sentences into the boxes ("When I get home."). Both frames want clauses.
// Kept free of the content library so it can be tested directly, and so
// storage doesn't have to pull in every word in the practice to build a plan.

/**
 * Need words that don't stand up after "I need". The rest — calm, space,
 * answers, respect — already do, and are left alone rather than padded.
 */
const NEED_PHRASES: Record<string, string> = {
  seen: "to be seen",
  valued: "to be valued",
  mattering: "to matter",
  choice: "a choice",
  "my pace": "my own pace",
  ground: "solid ground",
  sense: "this to make sense",
  truth: "the truth",
  realness: "this to be real",
};

/** The need word as it belongs after "I need". */
export const needPhrase = (word: string): string =>
  NEED_PHRASES[word.toLowerCase()] ?? word;

/**
 * Openers we're confident are not names. Lowercasing "They said…" is safe;
 * lowercasing "Sarah said…" is a small insult, so anything we don't
 * recognise keeps the capital it was typed with.
 */
const COMMON_OPENERS = new Set([
  "a", "after", "an", "another", "as", "at", "before", "both", "during",
  "everybody", "everyone", "he", "her", "his", "in", "it", "its", "my",
  "no", "nobody", "none", "nothing", "on", "our", "she", "some", "someone",
  "somebody", "that", "the", "their", "them", "there", "these", "they",
  "this", "those", "we", "what", "while", "you", "your",
]);

/**
 * A typed sentence, turned into something a frame can hold: no trailing full
 * stop, no capital we're sure about, and no second "when"/"if" if they opened
 * with the word the frame already supplies.
 */
function asClause(raw: string): string {
  const s = raw
    .trim()
    .replace(/^(when|whenever|if)\b[\s,]+/i, "")
    .replace(/[\s.,;:]+$/, "");
  const m = s.match(/^(\W*)([\w'’]+)/);
  if (!m) return s;
  const [, lead, word] = m;
  if (word === word.toLowerCase() || !COMMON_OPENERS.has(word.toLowerCase())) return s;
  return lead + word.toLowerCase() + s.slice(lead.length + word.length);
}

/**
 * The observation as it belongs after "When" — "My mom turned off the
 * nightlight." becomes "my mom turned off the nightlight".
 */
export const observationClause = asClause;

/**
 * The cue as it belongs after "If". The same job: the chips offer "my jaw
 * clenches", but a typed cue arrives as "When I get home."
 */
export const cueClause = asClause;

/**
 * The step as it belongs after "then I will". Unlike the two clauses above,
 * the first word here is a verb by construction — the box asks for one — so
 * the capital always comes off.
 */
export function actionPhrase(raw: string): string {
  const s = raw.trim().replace(/[\s.]+$/, "");
  return s ? s.charAt(0).toLowerCase() + s.slice(1) : "";
}
