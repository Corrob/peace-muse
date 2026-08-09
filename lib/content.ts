// Peace Muse — content library.
// All "intelligence" lives here as static data. No backend, no model calls.

export type Temper = "hot" | "anxious" | "tender" | "positive";
export type Direction = "self" | "other" | "body";

export interface Emotion {
  key: string;
  name: string;
  color: string;
  temper: Temper;
  specifics: string[];
  /** Somatic release guidance for the Let step. Empty for positive emotions. */
  release: string;
  /** Suggested need keys, pre-glowed on the need wheel. */
  needs: string[];
}

export interface Action {
  dir: Direction;
  /** Imperative, as shown on the choice button. */
  t: string;
  /** First-person form, for the "then I will…" half of the plan. */
  me: string;
}

export interface Need {
  key: string;
  name: string;
  color: string;
  /** Sharper words for the same need — the inner ring, mirroring Emotion. */
  specifics: string[];
  nurture: string;
  /** "Fierce" self-compassion bridge: kindness aimed at meeting the need, not only soothing. */
  honor: string;
  actions: Action[];
}

// Eight emotion families — Plutchik-inspired, tuned for everyday use.
export const EMOTIONS: Emotion[] = [
  {
    key: "anger",
    name: "Anger",
    color: "#c0453b",
    temper: "hot",
    specifics: ["frustrated", "resentful", "irritated"],
    release:
      "Anger is heat and motion — let's give it somewhere to go. Clench your fists as you breathe in… and release everything, hands and jaw, on the way out.",
    needs: ["autonomy", "honesty", "peace"],
  },
  {
    key: "fear",
    name: "Anxiety",
    color: "#7d6bc0",
    temper: "anxious",
    specifics: ["worried", "scared", "overwhelmed"],
    release:
      "Anxiety races; the long out-breath is the brake. Breathe in for four… and out for seven — longer than feels natural. Let the exhale do the work.",
    needs: ["peace", "meaning", "physical"],
  },
  {
    key: "sadness",
    name: "Sadness",
    color: "#3f6fb0",
    temper: "tender",
    specifics: ["down", "lonely", "grief"],
    release:
      "Sadness is heavy, and that's allowed. You don't have to lift it. Let it be here for a few breaths, and simply breathe underneath it.",
    needs: ["connection", "mattering", "meaning"],
  },
  {
    key: "hurt",
    name: "Hurt",
    color: "#b06a7a",
    temper: "tender",
    specifics: ["rejected", "embarrassed", "ashamed"],
    release:
      "This one's tender. If it feels right, place a hand on your heart. Breathe slowly. Nothing about you is wrong for feeling this.",
    needs: ["connection", "mattering", "peace"],
  },
  {
    key: "disgust",
    name: "Disgust",
    color: "#6e8b3d",
    temper: "hot",
    specifics: ["repelled", "put off", "uneasy"],
    release:
      "Hold it out at arm's length for a moment. You can look at it without letting it in. Breathe, and simply witness it there.",
    needs: ["honesty", "autonomy", "peace"],
  },
  {
    key: "confusion",
    name: "Confusion",
    color: "#c77fb0",
    temper: "anxious",
    specifics: ["lost", "startled", "torn"],
    release:
      "When things tilt, come back to the room. Breathe, and let's name what's actually around you before we try to make sense of it.",
    needs: ["meaning", "peace", "autonomy"],
  },
  {
    key: "joy",
    name: "Joy",
    color: "#e0a63c",
    temper: "positive",
    specifics: ["happy", "grateful", "excited"],
    release: "",
    needs: [],
  },
  {
    key: "trust",
    name: "Warmth",
    color: "#3e9e8e",
    temper: "positive",
    specifics: ["loving", "safe", "content"],
    release: "",
    needs: [],
  },
];

// Eight need families — warmer palette to signal the turn toward resolution.
export const NEEDS: Need[] = [
  {
    key: "connection",
    name: "Connection",
    color: "#c77fb0",
    specifics: ["seen", "closeness", "warmth"],
    nurture: "Of course this hurts — closeness with others matters.",
    honor: "Being kind to yourself here means letting someone close, not just enduring it alone.",
    actions: [
      {
        dir: "self",
        t: "Write the words you wish someone would say to you right now.",
        me: "write down the words I wish someone would say to me",
      },
      {
        dir: "other",
        t: "Send one honest message to a person you trust.",
        me: "send one honest message to someone I trust",
      },
      {
        dir: "body",
        t: "Go sit somewhere near other people for ten minutes.",
        me: "go sit somewhere near other people for ten minutes",
      },
    ],
  },
  {
    key: "autonomy",
    name: "Autonomy",
    color: "#d9a45f",
    specifics: ["choice", "space", "my pace"],
    nurture: "It makes sense — you need room to choose for yourself.",
    honor: "Kindness here has some spine in it: it means taking back a choice, not talking yourself out of wanting one.",
    actions: [
      {
        dir: "other",
        t: "Make one clear, doable request — instead of a demand.",
        me: "make one clear, doable request instead of a demand",
      },
      {
        dir: "self",
        t: "Name one thing in today that is still fully your choice.",
        me: "name one thing in today that is still fully my choice",
      },
      {
        dir: "body",
        t: "Take a short walk where you pick every single turn.",
        me: "take a short walk where I pick every single turn",
      },
    ],
  },
  {
    key: "peace",
    name: "Peace",
    color: "#6fa9b8",
    specifics: ["calm", "ground", "quiet"],
    nurture: "No wonder — some steady ground is what you're reaching for.",
    honor: "Being good to yourself here means actually setting something down, not carrying it more gracefully.",
    actions: [
      {
        dir: "self",
        t: "Write the one worry down, and the next tiny step beneath it.",
        me: "write the one worry down, and the next tiny step beneath it",
      },
      {
        dir: "body",
        t: "Do five slow rounds of 4-7-8 breathing.",
        me: "do five slow rounds of 4-7-8 breathing",
      },
      {
        dir: "other",
        t: "Ask someone to help carry one piece of this.",
        me: "ask someone to help carry one piece of this",
      },
    ],
  },
  {
    key: "meaning",
    name: "Clarity",
    color: "#8e86c8",
    specifics: ["answers", "direction", "sense"],
    nurture: "That tracks — you're trying to make sense of it, and that matters.",
    honor: "Kindness here looks like going and finding out, rather than sitting in the not-knowing.",
    actions: [
      {
        dir: "self",
        t: "Write the one question you actually need answered.",
        me: "write down the one question I actually need answered",
      },
      {
        dir: "other",
        t: "Ask someone who'd know the thing you're unsure about.",
        me: "ask someone who'd know the thing I'm unsure about",
      },
      {
        dir: "body",
        t: "Step outside and name what is simply, factually true right now.",
        me: "step outside and name what is simply, factually true",
      },
    ],
  },
  {
    key: "honesty",
    name: "Honesty",
    color: "#7fae6a",
    specifics: ["truth", "realness", "trust"],
    nurture: "Of course — you need this to be real, and above-board.",
    honor: "Kindness here is the firm kind: saying the true thing, gently, instead of swallowing it.",
    actions: [
      {
        dir: "self",
        t: "Write what you really think — unsent, for your eyes only.",
        me: "write what I really think, unsent, for my eyes only",
      },
      {
        dir: "other",
        t: "Say the true thing, kindly, to the person who needs to hear it.",
        me: "say the true thing, kindly, to the person who needs to hear it",
      },
      {
        dir: "body",
        t: "Stand tall and say it out loud once, to the empty room.",
        me: "stand tall and say it out loud once, to the empty room",
      },
    ],
  },
  {
    key: "mattering",
    name: "Mattering",
    color: "#d98a5a",
    specifics: ["to count", "valued", "respect"],
    nurture: "Of course it stings — you need to know that you count.",
    honor: "Honoring this means letting the evidence that you count actually land — from yourself first.",
    actions: [
      {
        dir: "self",
        t: "List three things you handled well this week.",
        me: "list three things I handled well this week",
      },
      {
        dir: "other",
        t: "Tell someone the good impact they had on you.",
        me: "tell someone the good impact they had on me",
      },
      {
        dir: "body",
        t: "Look in the mirror and say one true, good thing out loud.",
        me: "look in the mirror and say one true, good thing out loud",
      },
    ],
  },
  {
    key: "physical",
    name: "Rest",
    color: "#c8926f",
    specifics: ["sleep", "food", "a pause"],
    nurture: "Your body's asking for care — that isn't weakness.",
    honor: "Honoring this means giving your body the thing, not promising it later.",
    actions: [
      {
        dir: "body",
        t: "Give your body the thing it's asking for — water, food, or rest.",
        me: "give my body the thing it's asking for — water, food, or rest",
      },
      {
        dir: "self",
        t: "Cross one thing off today's list and let it be enough.",
        me: "cross one thing off today's list and let it be enough",
      },
      {
        dir: "other",
        t: "Tell someone you need to tap out and recharge.",
        me: "tell someone I need to tap out and recharge",
      },
    ],
  },
  {
    key: "play",
    name: "Lightness",
    color: "#e0b84c",
    specifics: ["fun", "ease", "delight"],
    nurture: "It's okay to want some lightness back.",
    honor: "Honoring this means letting yourself have some, without earning it first.",
    actions: [
      {
        dir: "body",
        t: "Move to one song, however your body wants to.",
        me: "move to one song, however my body wants to",
      },
      {
        dir: "self",
        t: "Do one small thing purely because it's fun.",
        me: "do one small thing purely because it's fun",
      },
      {
        dir: "other",
        t: "Invite someone into something light with you.",
        me: "invite someone into something light with me",
      },
    ],
  },
];

/**
 * LOVE · when the need can't be met.
 *
 * The practice's fourth step asks what would honor the need, which quietly
 * assumes the need can be honored. For grief, and for anything else that is
 * simply over, it cannot — and asking a bereaved person what small step would
 * meet their need for connection is the wrong question, evidently enough that
 * it needs no study behind it.
 *
 * These replace the need's own actions when that door is taken. They aim at
 * kindness rather than at the need, and they claim nothing: the closest
 * evidence (matching strategy to whether a situation is changeable at all) is
 * a single study, described in `docs/book-research.md` §2, and is not strong
 * enough to rest a design on. This is here because the question was wrong,
 * not because the literature told us the answer.
 */
export const TENDING_ACTIONS: Action[] = [
  {
    dir: "self",
    t: "Write down what you'd want someone to understand about this.",
    me: "write down what I'd want someone to understand about this",
  },
  {
    dir: "other",
    t: "Tell one person that this is hard right now — nothing more.",
    me: "tell one person that this is hard right now",
  },
  {
    dir: "body",
    t: "Do one ordinary, kind thing for yourself in the next hour.",
    me: "do one ordinary, kind thing for myself in the next hour",
  },
];

/**
 * Plans written as prohibitions backfire: "if X, then NOT Y" plans have
 * produced ironic rebound, strengthening the very habit they targeted, and
 * most strongly when the habit was already strong (Adriaanse et al., 2011 —
 * see `docs/book-research.md` §5). So the custom step gets a nudge toward
 * what the person will do instead.
 *
 * A gentle heuristic, like EVAL_WORDS: it prompts, it never blocks, and it
 * will sometimes be wrong ("stop by the store" is a fine step).
 */
export const NEGATION_HINTS = [
  "n't", "not ", "stop ", "avoid", "never", "no more", "quit ", "resist",
  "refrain", "cut out", "give up",
];

export const readsAsNegation = (s: string): boolean => {
  const v = ` ${s.toLowerCase().trim()} `;
  return NEGATION_HINTS.some((w) => v.includes(w));
};

export const SAVOR_ACTIONS: Action[] = [
  {
    dir: "other",
    t: "Tell someone specifically what you appreciate about them.",
    me: "tell someone specifically what I appreciate about them",
  },
  {
    dir: "self",
    t: "Write down what made this good, so you can find it again.",
    me: "write down what made this good, so I can find it again",
  },
  {
    dir: "body",
    t: "Do one small kind thing for someone while it's flowing.",
    me: "do one small kind thing for someone while it's flowing",
  },
];

/**
 * How strong the feeling is — five named states rather than a 1–10 slider.
 *
 * A slider asked people to distinguish a 6 from a 7 about their own anger,
 * which nobody can do reliably; the midpoints carried no shared meaning, so the
 * same felt state landed on different numbers for different people and on
 * different numbers for the same person twice. Five states with a plain
 * description each are quicker to answer, mean the same thing across people,
 * and read at a glance for someone who has little patience to spare.
 *
 * The cost is resolution: one step here is a fifth of the range rather than a
 * tenth, so the pre/post gate in plan.md moves with it (≥ 0.5, not ≥ 1.0).
 * Anything comparing turns across the change must check `scale` on the log row.
 */
export interface IntensityState {
  value: number;
  label: string;
  detail: string;
}

export const INTENSITY_STATES: IntensityState[] = [
  { value: 1, label: "Barely there", detail: "I notice it if I look" },
  { value: 2, label: "Present", detail: "In the background" },
  { value: 3, label: "Clearly here", detail: "Hard to ignore" },
  { value: 4, label: "Strong", detail: "It's most of what I feel" },
  { value: 5, label: "Gripping", detail: "It's all there is" },
];

/** The scale's identity, stored on every logged turn so old rows stay readable. */
export const INTENSITY_SCALE = 5;

/**
 * The state for a value, for reading one back in a sentence.
 *
 * The fallback is the middle state, and it should be unreachable: every caller
 * passes a value chosen in this session, and `LastTurn` stores no intensity, so
 * a stale 1–10 reading from an older visit can never arrive here. It exists
 * because the render path needs a word rather than a crash.
 */
export const intensityState = (v: number): IntensityState =>
  INTENSITY_STATES.find((s) => s.value === v) ?? INTENSITY_STATES[2];

// Gentle heuristic: evaluation/judgment words that aren't camera-observations.
export const EVAL_WORDS = [
  "always", "never", "rude", "unfair", "disrespect", "selfish", "stupid",
  "idiot", "lazy", "toxic", "ignored me", "manipulat", "abandon",
];

export const OBSERVATION_CHIPS = [
  "They said…", "They did…", "I said…", "I heard…", "I saw…", "Nothing was said…",
];

export const DIRECTION_LABEL: Record<Direction, string> = {
  self: "for yourself",
  other: "with someone",
  body: "in your body",
};

// Action ordering by the emotion's temperament.
export const TEMPER_ORDER: Record<Temper, Direction[]> = {
  hot: ["other", "body", "self"],
  anxious: ["body", "self", "other"],
  tender: ["self", "other", "body"],
  positive: ["self", "other", "body"],
};

/* ---------------------------------------------------------------
   LEARN · self-distancing
   Kross, Ayduk & Mischel (2005): a "why" question asked from a
   self-distanced perspective produces reflection; the same question
   asked from inside the memory produces rumination. The manipulation
   is a concrete spatial instruction, not a change of tone.
   --------------------------------------------------------------- */

export const DISTANCE_CUES: string[] = [
  "Take a few steps back from it, as though you were watching from across the room.",
  "Let the scene get a little smaller — you can see the whole room now, and the person in it.",
  "From here you can watch it without being inside it.",
];

/**
 * The premise the need wheel rests on, said out loud before we ask for a pick.
 * Without it, the wheel is eight words and no reason to choose between them.
 *
 * Stated as a working idea rather than a fact, deliberately. The feelings-carry-
 * needs frame comes from Nonviolent Communication and has no direct empirical
 * test behind it (`docs/book-research.md` §1) — one randomized trial of NVC with
 * null behavioural results, and nothing at all on this specific claim. It earns
 * its place by making the last step possible, which is a reason to keep it and
 * not a reason to assert it.
 */
export const NEED_PREMISE =
  "Here's the idea the next part rests on: a feeling like this usually points at something that mattered to you, and didn't happen.";

/** Third-person framing for the Learn question, so the "why" stays cool. */
export const distancedNeed = (feeling: string): string =>
  `From over there — what might someone feeling ${feeling} be needing right now?`;

/* ---------------------------------------------------------------
   LOVE · soothing
   Kirschner et al. (2019): self-compassion exercises produce a
   physiological soothing signature that positive excitement does not.
   Warmth and safety, not cheer or motivation.
   --------------------------------------------------------------- */

export interface SootheCopy {
  /** Names the difficulty — the mindfulness component. */
  opener: string;
  /** Slow-revealed lines: common humanity, then self-kindness. */
  lines: string[];
  /** Optional body anchor. Always offered, never required. */
  gesture: string;
}

export const SOOTHE: Record<Temper, SootheCopy> = {
  hot: {
    opener: "This one has heat in it. That heat came from somewhere that matters to you.",
    lines: [
      "Anyone who cared about this would have felt some version of it.",
      "You don't have to be calm to deserve some kindness right now.",
      "May you be as fair to yourself as you'd be to anyone else here.",
    ],
    gesture: "If it feels right: unclench your hands, and let your shoulders drop an inch.",
  },
  anxious: {
    opener: "This is a lot to be carrying at once, and it's asking a lot of your body.",
    lines: [
      "Bodies do this. It's an old system trying to keep you safe.",
      "You don't have to solve it in the next minute.",
      "May you be gentle with yourself while this settles.",
    ],
    gesture: "If it feels right: one hand on your chest, and let the out-breath be long.",
  },
  tender: {
    opener: "This is a tender one. It hurts because something in it mattered.",
    lines: [
      "Everyone who has cared about someone has been here.",
      "Nothing about you is wrong for feeling this.",
      "May you be kind to yourself right now, the way you would be to someone you love.",
    ],
    gesture: "If it feels right: a hand over your heart, and a little warmth there.",
  },
  positive: {
    opener: "This is a good moment, and it's allowed to be simply that.",
    lines: [
      "Good moments are as real as hard ones, and they pass just as quickly.",
      "You're allowed to have this without earning it.",
      "May you let it land, all the way, before you move on.",
    ],
    gesture: "If it feels right: slow down for one breath and notice where you feel it.",
  },
};

/**
 * Shame gets its own words, keyed by the shade rather than the family.
 *
 * It sits inside Hurt on the wheel, and it does not behave like the rest of
 * that family: hurt is defined by relational devaluation — someone valued you
 * less than you thought — while shame is a verdict on the whole self, and it
 * tracks depressive symptoms far more closely than guilt does (r = .43 vs .28
 * across 108 studies; `docs/book-research.md` §4). Sharing Hurt's soothing copy
 * meant answering "I am bad" with "nothing about you is wrong for feeling this",
 * which addresses the feeling and leaves the verdict standing.
 *
 * Warmth is still the right move here — compassion-focused imagery reduced
 * shame, and worked *better* for the most ashamed. What changes is the content:
 * separate the act from the self, and say the common-humanity line about the
 * doing rather than about the feeling.
 */
export const SHADE_SOOTHE: Record<string, SootheCopy> = {
  ashamed: {
    opener: "Shame goes after the whole of you. That's the part it gets wrong.",
    lines: [
      "What you did and what you are aren't the same size.",
      "Anyone who cared about doing right by people has been here.",
      "May you be as fair to yourself as you'd be to anyone else who did this.",
    ],
    gesture: "If it feels right: unhunch a little — shoulders back, chin level.",
  },
};

/**
 * Second door for users who bounce off self-directed warmth.
 * Fear of self-compassion is a measured construct (Gilbert et al., 2011);
 * the friend framing does the same work with less resistance.
 */
export const FRIEND_PROMPT =
  "If a friend told you exactly this — the same situation, the same feeling — what would you say to them?";
export const FRIEND_TURN =
  "Read that back. Would you be willing to say it to yourself?";

/* ---------------------------------------------------------------
   CLOSE · if-then plan
   Gollwitzer & Sheeran (2006): contingent "if X, then I will Y" plans
   beat general intentions (d = 0.65). Sheeran et al. (2024): larger
   effects when the plan is rehearsed at least once.
   --------------------------------------------------------------- */

/** Body-and-behavior cues, so the trigger is something the user will actually notice. */
export const CUES: Record<Temper, string[]> = {
  hot: [
    "I feel my chest tighten",
    "my jaw clenches",
    "I want to fire off a reply",
  ],
  anxious: [
    "my thoughts start racing",
    "I catch myself checking my phone again",
    "I feel my breath go shallow",
  ],
  tender: [
    "the heaviness comes back",
    "I start replaying it",
    "I feel that sting again",
  ],
  positive: [
    "I notice this lightness again",
    "something small goes right",
    "I catch myself smiling at nothing",
  ],
};

/**
 * Mix a hex color toward white. Used to tint the shades of one feeling so the
 * inner ring reads as a range of the same hue — and it has to stay hex, since
 * label contrast is computed from the value.
 */
export function lighten(hex: string, amount: number): string {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c: number) => Math.round(c + (255 - c) * amount);
  return (
    "#" +
    [mix((n >> 16) & 255), mix((n >> 8) & 255), mix(n & 255)]
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
  );
}

export const getEmotion = (key: string | null) =>
  EMOTIONS.find((e) => e.key === key);
export const getNeed = (key: string | null) => NEEDS.find((n) => n.key === key);
