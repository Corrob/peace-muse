// Peace Muse — the long-form reading of the practice.
//
// Four essays, one per step, for people who would rather read than tap. The
// prose lives here as data (not JSX) for two reasons: it keeps all of the
// practice's words in `lib/` alongside `content.ts`, and it stays close enough
// to plain text to be lifted into a manuscript later.
//
// Inline markup understood by <Prose>: *emphasis*, **strong**, [text](href).
// Everything a page renders — heading, lede, metadata — comes from this file.
//
// One incident runs through all four essays as `scene` blocks: the same person,
// the same week, moving one step further each time. A reader can follow only
// the scenes and still see a whole turn.

export type Block =
  | { k: "p"; t: string }
  /** The running example — one incident, carried through all four essays. */
  | { k: "scene"; t: string }
  /** Anchors are derived from the text, so headings stay linkable. */
  | { k: "h2"; t: string }
  | { k: "h3"; t: string }
  | { k: "quote"; t: string }
  | { k: "list"; items: string[] }
  | { k: "try"; title: string; items: string[] }
  | { k: "note"; t: string };

export interface Essay {
  slug: string;
  /** The step's one word. */
  word: string;
  /** The step's color, matching the wheel and the four-arc mark. */
  color: string;
  /** One line on the index card — what the essay reveals, not what the step is. */
  gist: string;
  /** Page <h1>. */
  title: string;
  /**
   * <title> for search results, when it should lead with the reader's words
   * rather than ours. Falls back to `title`.
   */
  titleTag?: string;
  /** Opening paragraph, set larger. */
  lede: string;
  /** <meta name="description"> — written for a search result, not for us. */
  description: string;
  /** Honest estimate, rounded down. */
  minutes: number;
  blocks: Block[];
}

/** Last human pass over the essays. Shown as a freshness signal, not a boast. */
export const REVIEWED = "2026-07-29";
/** "July 2026" — derived, so the two can't drift apart. */
export const REVIEWED_LABEL = new Date(REVIEWED).toLocaleDateString("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/* ------------------------------------------------------------------ LOOK */

const LOOK: Essay = {
  slug: "look",
  word: "Look",
  color: "#7d6bc0",
  gist: "The first word is never the true one. How to wait for the second.",
  title: "How to name a feeling exactly",
  lede:
    "*Bad.* *Fine.* *Off.* These are the words you reach for when something is wrong, and not one of them says what. Look is the minute you spend finding the word that does.",
  description:
    "Naming a feeling precisely takes some of the heat out of it — even when it doesn’t feel like it’s working. How to find the exact word, not the nearest one.",
  minutes: 7,
  blocks: [
    {
      k: "scene",
      t: "Say someone at work told you last week that they would handle a thing. This morning it came up in a meeting as not done, and they said nothing. You have been carrying it around since, and *angry* is the word you would use if anyone asked.",
    },

    { k: "h2", t: "What the step actually is" },
    {
      k: "p",
      t: "Feelings travel in bulk. *Bad.* *Fine.* *Stressed.* *Off.* These are containers, not names — they say something is in there without saying what. Look is the step where you open the container and find the specific word.",
    },
    {
      k: "p",
      t: "In the practice this happens on a wheel with two rings. The outer ring holds eight families: anger, anxiety, sadness, hurt, disgust, confusion, joy, warmth. You pick the family first, because that part is usually easy — you can generally feel whether something is hot, or heavy, or tilting. The inner ring then offers sharper words inside that family: frustrated, resentful, irritated for anger; worried, scared, overwhelmed for anxiety; down, lonely, grieving for sadness.",
    },
    {
      k: "p",
      t: "Two rings, two taps, a quick read of how strong it is, and then — if you want — one plain line about what happened. If the feeling is very strong, the practice skips the writing until after the next step, on the grounds that nobody should have to compose a sentence at their worst moment. The whole thing is meant to take under a minute.",
    },

    { k: "h2", t: "Why the exact word does something" },
    {
      k: "p",
      t: "Putting a feeling into words is one of the better-studied moves in emotion regulation, and it goes by an unglamorous name: *affect labeling*. In a set of four studies, [Lieberman and colleagues (2011)](https://doi.org/10.1037/a0023503) found that labeling what you feel reduced self-reported distress — compared with just looking at the thing — about as effectively as reappraisal or distraction, the two strategies people normally reach for.",
    },
    {
      k: "p",
      t: "There is a catch, and it is the most useful thing on this page. In three of those four studies, participants predicted beforehand that labeling *would not* help. They expected reappraisal to work and distraction to work, and they were wrong about naming — it worked anyway. [Torre and Lieberman (2018)](https://doi.org/10.1177/1754073917742706) call it implicit regulation: it produces the effects of a regulation strategy without feeling like one while it happens.",
    },
    {
      k: "note",
      t: "So *did that feel like it helped?* is the wrong test for this step. The click may not come. That is not evidence the step did nothing.",
    },
    {
      k: "p",
      t: "The wider finding is about precision rather than labeling alone. People who habitually distinguish between their feelings in fine grain — what researchers call emotion differentiation — cope differently when things get intense. [Kashdan, Barrett and McKnight (2015)](https://doi.org/10.1177/0963721414550708) summarize a literature in which, under high distress, people higher in differentiation are less likely to reach for binge drinking, aggression, or self-injury, show less neural reactivity to rejection, and report less severe anxiety and depression.",
    },
    {
      k: "note",
      t: "Both of those studies are lab work — pictures on a screen, or a memory recalled on cue — and the effects across this literature are small. Expecting them to carry into your actual Tuesday is reasonable; it has not been shown. And if what you are carrying is heavier than a hard moment, naming it is not the tool: in the US, call or text **988**, or find a line at [findahelpline.com](https://findahelpline.com).",
    },
    {
      k: "p",
      t: "That is a correlation with a plausible mechanism, not a promise. But it points at something you can feel inside a single session: *frustrated* and *resentful* are different problems. Frustration is about a blocked path; resentment is about an unpaid debt. They want different next steps. If you file both as *angry*, you cannot pick the right one.",
    },

    { k: "h2", t: "How to find the true word" },
    {
      k: "p",
      t: "The nearest word arrives first. The true word usually arrives second. Some people notice a small physical *yes* when it lands, or a wince; if you get nothing at all, that is common, and it does not mean you picked wrong — take the closest word and move on. Three things help.",
    },
    { k: "h3", t: "Say it as weather, not identity" },
    {
      k: "p",
      t: "*There is fear here* leaves room to look at it. *I am a fearful person* does not — it turns the naming into a verdict, and a verdict is something you would rather avoid arriving at. The feeling is passing through. Keep the grammar that says so.",
    },
    { k: "h3", t: "Expect a stack" },
    {
      k: "p",
      t: "Most hard moments come layered: hurt with anger over the top, or anxiety with something like grief underneath. You are not looking for the only word, just the loudest one. The rest can wait its turn, or get its own turn later.",
    },
    { k: "h3", t: "Pass the camera test on what happened" },
    {
      k: "p",
      t: "If you write a line about the situation, write only what a camera would have caught. *She said she would handle it and then didn’t mention it again* is camera-visible. *She completely ignored me, as usual* is not — that is a conclusion, and it is doing two jobs at once: reporting an event and filing a charge.",
    },
    {
      k: "p",
      t: "The distinction comes from [Nonviolent Communication](https://www.cnvc.org/), which separates observation from evaluation and treats the mixing of the two as the main way conversations go wrong. It is worth borrowing even when the conversation is only with yourself, because an evaluation asks to be defended, and a defended feeling is hard to look at. Words like *always*, *never*, *rude*, *unfair*, and *selfish* are usually the seam where the two got mixed.",
    },

    { k: "h2", t: "Three ways it swells" },
    {
      k: "p",
      t: "**It turns into venting.** The obvious way to deepen Look is to keep writing until everything is out. Reviewing the expressive-writing literature, [Baikie and Wilhelm (2005)](https://doi.org/10.1192/apt.11.5.338) note that the immediate effect of writing about an emotional event is typically a short-term *increase* in distress and a *decrease* in positive mood, with benefits appearing at later follow-up, and that the health benefits are unrelated to how much distress got expressed. There is also little support for catharsis as the mechanism, and writing about the event *and* the feeling beats writing about the feeling alone. So a long unstructured vent trades this hour of your mood for benefits that may arrive weeks later, and expressing more distress does not buy more of them. That is a poor trade inside a five-minute session — which is why the practice gives you one line, the event alongside the feeling’s name, and no more room.",
    },
    {
      k: "p",
      t: "**It turns into a diagnosis.** Look is naming, not assessment. You are choosing a word for today, not a category for yourself.",
    },
    {
      k: "p",
      t: "**It skips to why.** *I feel overlooked because he* — stop. The why has [a step of its own](/read/learn), and it needs a distance you do not have yet. Name the thing first.",
    },

    {
      k: "try",
      title: "On paper, without the app",
      items: [
        "Write the container word you would normally use. *Bad*, *fine*, *stressed*.",
        "Now write three more specific candidates. Do not evaluate them yet.",
        "Read each one back as *there is ___ here.* One will land harder. That is the word.",
        "In one sentence, write what a camera saw. If *always*, *never*, or a character judgment is in it, cross the sentence out and try again.",
        "If the feeling is very strong right now, skip the writing and go breathe first. Come back to the sentence after.",
        "Stop. Even if there is much more to say. Especially then.",
      ],
    },
    {
      k: "quote",
      t: "The word you are looking for is the one that makes the feeling smaller and clearer at the same time.",
    },
    {
      k: "p",
      t: "Now it has a name, and you do not have to do anything with it. [Not for a few breaths, anyway](/read/let).",
    },
  ],
};

/* ------------------------------------------------------------------- LET */

const LET: Essay = {
  slug: "let",
  word: "Let",
  color: "#3e9e8e",
  gist: "The step where nothing happens, and why it changes the next one.",
  title: "Letting a feeling be here, without fixing it",
  titleTag: "How to let a feeling be here, without fixing it",
  lede:
    "Nothing happens in this step, which is exactly what makes it hard. For a few breaths the feeling is allowed to be here as it is — not solved, not argued with, not talked down.",
  description:
    "Allowing a feeling before you analyze it changes what the analysis does. Why a longer out-breath settles you, and how letting differs from wallowing.",
  minutes: 5,
  blocks: [
    {
      k: "scene",
      t: "The word turned out to be *resentful*. Not *angry*, which was the nearest one, and not *irritated*, which would have been letting it off. So it is here now, named, sitting in the chest and the jaw — and the reply is already half-written somewhere behind the eyes.",
    },

    { k: "h2", t: "The step that does nothing" },
    {
      k: "p",
      t: "Once a feeling has a name, the fix is right there, and the practice makes you stop in front of it. Nothing gets solved here. You breathe a few times with the feeling you just named, and you let it be here.",
    },
    {
      k: "p",
      t: "It looks like a transition screen. It is the step that decides what the next one becomes. Analysis done while you are still fighting a feeling tends to come out as prosecution — of yourself, or of whoever is in the story. Analysis done after you have stopped fighting it comes out as curiosity. Same question, different temperature.",
    },

    { k: "h2", t: "Allowing is not a neutral wrapper" },
    {
      k: "p",
      t: "You would assume that the framing around an exercise is decoration and the exercise is the active part. It has been tested: a 2023 study in *Frontiers in Psychology* found that adding [emotion-acceptance instructions](https://doi.org/10.3389/fpsyg.2023.1192595) improved outcomes, and that outcomes were better for writers who engaged genuinely. That was a writing task rather than a breathing one — but it shows the framing is not inert packaging.",
    },
    {
      k: "p",
      t: "The usual explanation is straightforward, if not proven: resisting a feeling tends to add a second feeling on top of the first — irritation at being anxious, shame about being hurt — and the second is often the heavier of the two. Letting the first one be here does not make it pleasant. It stops you paying interest on it.",
    },
    {
      k: "note",
      t: "Allowing a feeling is not approving of the situation that caused it. You can accept that anger is here and still think what happened was wrong. *Let* applies to the feeling, never to the circumstance.",
    },

    { k: "h2", t: "What the breath is for" },
    {
      k: "p",
      t: "Unless you rate the feeling mild, the practice puts a slowly breathing ember on this screen, and its speed is chosen. Slow breathing — somewhere around five or six breaths a minute, well under resting pace — is roughly where heart-rate variability peaks for most adults, which is why paced-breathing protocols cluster near [0.1 Hz](https://pmc.ncbi.nlm.nih.gov/articles/PMC9091602/). The exact rate differs person to person, so there is no number to chase. You do not need to count, either: following something already moving at about the right speed is easier than doing arithmetic while upset.",
    },
    {
      k: "p",
      t: "A longer out-breath than in-breath is the shape most paced-breathing instructions use, and it is where many people notice the settling. Four in, seven out is a reasonable shape; so is one slow sigh.",
    },
    {
      k: "note",
      t: "Turning attention inward does not settle everyone. In large surveys of people who meditate, roughly a quarter report unwanted or unpleasant effects, and the difficulties that last tend to involve climbing arousal or a sense of unreality — feeling numb, oddly distant from yourself, or that time has slipped. Those are the signs to stop on, and they matter more than which practice you were doing: there is no good evidence that the breath in particular is the risky ingredient. If any of that starts, stop, open your eyes, and name three things that are factually in the room. That alternative is what many clinicians use rather than something trials have tested, and it is offered here as a peer of the breath rather than a lesser version of it. Allowing does not have to happen through the breath at all.",
    },
    {
      k: "p",
      t: "Different families of feeling want different things from the body, so the practice offers a specific gesture rather than one generic instruction:",
    },
    {
      k: "list",
      items: [
        "**Anger** is heat and motion, so give it somewhere to go: clench your fists on the in-breath, then release everything, hands and jaw, on the way out.",
        "**Anxiety** races, and the long exhale is the brake. In for four, out for seven, longer than feels natural.",
        "**Sadness** is heavy, and you do not have to lift it. Let it sit there and breathe underneath it.",
        "**Hurt** is tender. If it feels right, a hand over your own heart, and slow breathing.",
        "**Disgust** wants distance. Put the image out at arm’s length, where you can see the edges of it.",
        "**Confusion** wants ground. Name what is factually around you in the room before trying to make sense of anything.",
      ],
    },
    {
      k: "p",
      t: "Joy and warmth get no gesture, because nothing needs releasing. And if a gesture feels like a performance, drop it — the breath alone is enough, and the practice never requires the body part.",
    },

    { k: "h2", t: "Letting versus wallowing" },
    {
      k: "p",
      t: "Letting a feeling be here is *contact*: you notice it, where it sits, what it is doing, and you keep breathing. Wallowing is *narration*: you replay the scene, sharpen the case, rehearse what you should have said. One settles; the other feeds.",
    },
    {
      k: "p",
      t: "The tell is direction. If the story is getting more detailed, that is [rumination](/read/learn) rather than contact, and the breath is the way back. If things are getting quieter and the feeling is simply present, the step is working. A few breaths is the whole dose — long enough to stop resisting, short enough that you cannot build a case.",
    },
    {
      k: "p",
      t: "The other failure is the opposite one: turning Let into a technique for making the feeling leave. That is fixing in a calmer voice. The feeling may well soften, and that is welcome, but it is not the assignment. The assignment is that for a few breaths nothing has to change.",
    },

    {
      k: "try",
      title: "On paper, without the app",
      items: [
        "Sixty seconds on a timer, or six slow breaths. Long enough to stop resisting, short enough that you cannot build a case.",
        "Say the name you found, once: *there is ___ here.*",
        "Find where it sits — chest, throat, jaw, stomach, or nowhere in particular. All of those are answers.",
        "Breathe so the out-breath is longer than the in-breath. Unhurried rather than deep.",
        "When you notice yourself narrating the story again, return to the out-breath. Expect to do this several times; that is the exercise, not a failure of it.",
      ],
    },
    {
      k: "quote",
      t: "You are not trying to feel better yet. You are trying to stop spending energy on not feeling this.",
    },
    {
      k: "p",
      t: "When the resistance drops, even slightly, *why* [becomes a question with an answer](/read/learn) instead of a way to stay up until two.",
    },
  ],
};

/* ----------------------------------------------------------------- LEARN */

const LEARN: Essay = {
  slug: "learn",
  word: "Learn",
  color: "#e0a63c",
  gist: "Why the same question is reflection at one distance and 2am at another.",
  title: "How to ask why without spiraling",
  titleTag: "How to ask why without spiraling into rumination",
  lede:
    "The third step asks the most dangerous question in the practice. *Why do I feel this way?* can produce genuine insight or several hours of spiraling, and the difference is almost entirely a matter of where you are standing when you ask it.",
  description:
    "Reflection and rumination ask the same question — the difference is where you stand. How to ask why from a step back, and hear the need underneath.",
  minutes: 7,
  blocks: [
    {
      k: "scene",
      t: "Six breaths in, the jaw has come down half an inch. The heat has not gone anywhere. What has changed is that there is room now to ask a question about it — which is also the moment things could go badly, because the obvious question is *why did they do that to me*, and that one has no floor.",
    },

    { k: "h2", t: "The same question, two different outcomes" },
    {
      k: "p",
      t: "There are two versions of this evening. In one, you ask why something got to you and something loosens; you see the shape of it, and it is smaller than it was. In the other, you ask the identical question and you are still awake at two in the morning, on the fourth rerun, arguing with someone who is asleep.",
    },
    {
      k: "p",
      t: "The difference has been isolated experimentally. [Kross, Ayduk and Mischel (2005)](https://doi.org/10.1111/j.1467-9280.2005.01600.x) had people recall an anger-provoking event and crossed two variables: whether they analyzed it from *inside* the memory or from a *step back*, and whether they focused on *what* they felt or *why*. The combination that produced cool, reflective processing without reigniting the anger was the self-distanced *why*. Immersed-why is the recipe for rumination, and it is also the one that comes naturally.",
    },
    {
      k: "p",
      t: "Two things in that result matter for you. The distanced group did not simply feel calmer; they wrote differently, spending less of the page on vivid detail and more on what the thing meant. And it worked whether or not the situation had been resolved, so it is not limited to tidy, finished memories.",
    },
    {
      k: "p",
      t: "A later experiment ([Kross and Ayduk, 2008](https://doi.org/10.1177/0146167208315938)) and their review of the whole program ([2011](https://doi.org/10.1177/0963721411408883)) report that distanced reflection and plain distraction look much the same on the day, then diverge: a week out, the distanced group had ruminated less and was less distressed on revisiting the event.",
    },
    {
      k: "note",
      t: "Worth keeping in view: this was a memory recalled on cue, in a lab, and the effects across this literature are small. Whether the same move holds in a live 2am spiral is plausible and untested. If a feeling is bigger than a hard moment, the step to take is not this one — in the US, call or text **988**, or find a line at [findahelpline.com](https://findahelpline.com).",
    },
    {
      k: "note",
      t: "This is why the practice makes you take a step back *before* it asks you anything about the feeling. Asking why from inside the memory is the combination that does not work — that part *was* tested. Whether the four steps have to come in this order is a different question, and nobody has tested that one — [the reading index says what we do and don't know about that](/read#why-this-order).",
    },

    { k: "h2", t: "How to actually get some distance" },
    {
      k: "p",
      t: "The instruction in the research is spatial and concrete, not a change of attitude. *Be more objective* does nothing. *Take a few steps back and watch it from across the room* does something. Any of these will do:",
    },
    {
      k: "list",
      items: [
        "Watch the scene from across the room, with yourself in it.",
        "Let it get smaller, until you can see the whole room and everyone in it.",
        "Describe it in the third person: *she was sitting there when the message arrived.*",
        "Move it to last month, and ask what you would say about it from there.",
      ],
    },
    {
      k: "p",
      t: "Then ask the why in the third person too: *why might someone in that situation feel resentful?* The pronoun is doing real work. *Why am I so resentful?* pulls you back inside the memory, and usually collects a verdict on your character along the way. *Why might someone feel that?* is answerable, and the answer tends to be a reason rather than a fault.",
    },
    {
      k: "p",
      t: "Stay at that altitude. If your answer starts including exact quotes and the order things happened in, you have slid back down into detail and the heat is coming with it. Pull back up to pattern and meaning.",
    },

    { k: "h2", t: "Under the feeling, a need" },
    {
      k: "p",
      t: "A well-asked why usually bottoms out somewhere specific: something that mattered to you was not being met. The practice aims the question straight at that floor — *what might someone feeling resentful be needing right now?* — which is the same distanced question with its answer already pointed at. That is the second half of the step, and it uses the same two-ring shape as the first: eight families of need, each with sharper words inside.",
    },
    {
      k: "list",
      items: [
        "**Connection** — to be seen, closeness, warmth.",
        "**Autonomy** — choice, space, your own pace.",
        "**Peace** — calm, ground, quiet.",
        "**Clarity** — answers, direction, sense.",
        "**Honesty** — truth, realness, trust.",
        "**Mattering** — to count, to be valued, respect.",
        "**Rest** — sleep, food, a pause.",
        "**Lightness** — fun, ease, delight.",
      ],
    },
    {
      k: "p",
      t: "This vocabulary also comes from Nonviolent Communication, where the working claim is that feelings are messengers for needs, and that anger in particular is nearly always standing in front of one. The practice then makes its own guess at which needs go with which feeling — anger toward autonomy, honesty, or peace; sadness toward connection, mattering, or clarity — and glows those on the wheel. That mapping is ours, not a finding, and it is regularly wrong. Overrule it.",
    },
    { k: "h3", t: "A need is not a strategy" },
    {
      k: "p",
      t: "*I need him to reply within the hour* is a strategy — one particular person doing one particular thing. The need underneath it might be reassurance, or respect for your time, or simply knowing where you stand. Needs have many possible strategies; strategies have one, and it usually depends on someone else cooperating.",
    },
    {
      k: "p",
      t: "Naming the need rather than the strategy is what makes the last step possible. There is no honest move available to you toward *he must reply*. There are several toward *I need to know where I stand.*",
    },

    { k: "h2", t: "When why turns on you" },
    {
      k: "p",
      t: "**Why becomes who.** *Why did that get to me* quietly turns into *what is wrong with me that it got to me.* That is not the why in the research; it is self-attack in a lab coat. If you catch it, re-ask the question in the third person.",
    },
    {
      k: "p",
      t: "**Why becomes mind-reading.** *Why did they do that* is unanswerable from here, and the guesses tend to be uncharitable and sticky. Stay on your own side of the fence: the question is why *this* landed the way it did on *you*.",
    },
    {
      k: "p",
      t: "**The need gets picked off the safe list.** *Peace* is easier to admit to than *mattering*. If a word you skipped past keeps coming back, it may be worth writing down — and if you would rather not today, the practice still works with the safer one.",
    },

    {
      k: "try",
      title: "On paper, without the app",
      items: [
        "Move. Stand up, cross the room, sit somewhere else. Do the rest from there.",
        "Describe what happened in the third person, in three sentences at most.",
        "Ask: *why might someone in that situation feel [the word you found](/read/look)?*",
        "Write the answer as a reason, not a verdict. If a character judgment appears, rewrite it as a sentence about the situation.",
        "Finish this: *what was not being met was…* If the answer names another person’s behavior, ask what you would have had from it — that is the need.",
      ],
    },
    {
      k: "quote",
      t: "Reflection and rumination ask the same question. Only one of them is standing far enough back to hear the answer.",
    },
    {
      k: "p",
      t: "So there is a named feeling and a named need. What there is not yet is [any kindness about it](/read/love), and that turns out to be the part that carries the session.",
    },
  ],
};

/* ------------------------------------------------------------------ LOVE */

const LOVE: Essay = {
  slug: "love",
  word: "Love",
  color: "#c77fb0",
  gist: "Kindness first — not to be nice, but because the plan depends on it.",
  title: "Warmth first, then one small step",
  titleTag: "Self-compassion first, then one small step",
  lede:
    "Warmth first, then the plan. Almost everyone does it the other way round, or skips the warmth and treats the plan as the point.",
  description:
    "Why self-compassion settles the body in a way that cheering yourself up does not — and how to turn the need you found into an if-then plan you’ll act on.",
  minutes: 9,
  blocks: [
    {
      k: "scene",
      t: "The need turned out to be *mattering* — not one of the three the practice had guessed, and not the *peace* that would have been easier to write down. Their word carried and mine did not. Whatever comes next has to answer that, which rules out the reply I have been drafting since this morning.",
    },

    { k: "h2", t: "Why warmth comes before the plan" },
    {
      k: "p",
      t: "By this point you know what you feel and what you need, and the fix is right there. The practice stops for warmth first, because that is where the felt payoff of the session comes from — and because a plan made in a spirit of self-correction tends to be a punishment with a deadline on it.",
    },
    {
      k: "p",
      t: "[Kirschner and colleagues (2019)](https://doi.org/10.1177/2167702618812438) compared two brief self-compassion exercises against three controls, including a positive-excitement condition, in 135 people. Self-compassion and excitement both raised warm, affiliative feeling and lowered self-criticism; so far, tied. What only the self-compassion conditions produced was the physiological pattern: lower heart rate, lower skin conductance, higher heart-rate variability, the signature associated with regulating well under difficulty. Rumination produced the inverse, in both the self-reports and the body.",
    },
    {
      k: "p",
      t: "Cheering yourself up and being kind to yourself are not the same move. Only one of them settles the body. Which is why this step is warm rather than upbeat — no fanfare, no *you’ve got this*.",
    },

    { k: "h2", t: "What self-kindness sounds like when it works" },
    {
      k: "p",
      t: "In [Kristin Neff’s framing](https://doi.org/10.1146/annurev-psych-032420-031047), self-compassion has three moving parts: noticing that this is hard, remembering that being human is a shared condition rather than a personal defect, and speaking to yourself with some warmth. In the practice that arrives as an opening line and three more, slowly. This is the version for a feeling with heat in it; there are others for anxiety, for tenderness, and for good moments:",
    },
    {
      k: "quote",
      t: "This one has heat in it. That heat came from somewhere that matters to you. Anyone who cared about this would have felt some version of it. You don’t have to be calm to deserve some kindness right now. May you be as fair to yourself as you’d be to anyone else here.",
    },
    {
      k: "p",
      t: "Note what is absent. No reassurance that it will be fine, no reframe, no silver lining. Warmth is not optimism, and it is not agreement that you were right. It is the tone you would use with someone you like who is having a bad day.",
    },
    { k: "h3", t: "If self-directed warmth makes you flinch" },
    {
      k: "p",
      t: "For some people the warm prompt produces resistance rather than relief. This is documented: *fear of compassion* is a measured construct, with scales built for it by [Gilbert and colleagues (2011)](https://doi.org/10.1348/147608310X526511), and the people most likely to bounce off self-directed warmth are the highly self-critical — precisely the people the step was written for. If that is you, nothing has gone wrong, and you do not have to force it.",
    },
    {
      k: "p",
      t: "There is a second door, and it is not a lesser one: *if a friend told you exactly this — same situation, same feeling — what would you say to them?*",
    },
    {
      k: "p",
      t: "That question is usually easy to answer, and the answer is usually more generous than anything you would aim at yourself. Write it down as you would say it to them, in their words, out loud if you can. Then read it back and ask whether you would be willing to say it to yourself. Most of the resistance turns out to be to the aiming, not to the content — and if the answer is still no today, the honest move is to let the friend version stand and go on to the step. It does the same work.",
    },
    {
      k: "p",
      t: "Neff also describes a fiercer form of self-compassion, one oriented toward protecting yourself and getting your needs met rather than only soothing. That is the hinge into the second half of this step. Kindness here has some spine in it: honoring a need for rest means going to bed, not scheduling rest for Saturday; honoring autonomy means taking back a choice, not talking yourself out of wanting one.",
    },

    { k: "h2", t: "One small step, in if-then form" },
    {
      k: "p",
      t: "Then the session asks for a single action that honors the need — offered in three directions, because the same need can be met in more than one way: something for yourself, something with another person, something in your body. Three options, one choice. A list of five good ideas is a list nobody does.",
    },
    {
      k: "p",
      t: "Except that some needs cannot be met. The person is gone; the job ended; the thing is simply done. Asking what small step would honor your need for connection, when the connection you mean is with someone who died, is the wrong question — and being asked a wrong question at your worst moment is its own small injury. So there is a fourth door on that screen, *this one can't be met*, and it changes the question rather than the person: not what would honor the need, but what would be kind, given that this part is not going to change. It is not a lesser version of the step. For some turns it is the only honest one.",
    },
    {
      k: "note",
      t: "That door is a design judgment, not a finding. The nearest evidence — that matching your strategy to whether a situation is changeable at all predicts how well it goes — is one study of 170 people, and it is not strong enough to build a practice on. What it is strong enough to do is stop the practice asking something impossible.",
    },
    {
      k: "p",
      t: "Insight is the satisfying part. It is not the part that shows up in the data. A 2025 preprint from [Schleider and colleagues](https://doi.org/10.31234/osf.io/4er7m_v1) dismantled a single-session intervention into psychoeducation, testimonials, and action planning, and tested all combinations in 889 people: only action planning significantly reduced depressive symptoms at two and eight weeks, and the effects were small (d = −0.18 and −0.12). That was a behavioral-activation intervention rather than this one, and it is a preprint, so hold it loosely. It is a reason to end on a plan — not a claim that ending on a plan treats depression.",
    },
    {
      k: "p",
      t: "The form of the plan is better established. [Gollwitzer and Sheeran (2006)](https://doi.org/10.1016/S0065-2601(06)38002-1) meta-analyzed 94 tests across more than 8,000 people and found that implementation intentions — plans in *if situation Y, then I will do Z* form — produced a medium-to-large effect on goal attainment, around d = 0.65. A later meta-analysis of 642 tests ([Sheeran, Listrom and Gollwitzer, 2024](https://doi.org/10.1080/10463283.2024.2334563)) put the effects in the .27 to .66 range, and found them larger when the plan used the contingent if-then form, when motivation was high, and when the plan had been rehearsed at least once.",
    },
    {
      k: "p",
      t: "Which is why the practice ends by pairing your step with a cue and reading it back to you, once:",
    },
    {
      k: "quote",
      t: "If I want to fire off a reply, then I will list three things I handled well this week.",
    },
    {
      k: "p",
      t: "That plan will look like the wrong shape to anyone waiting for the confrontation. It is aimed at the need — evidence that you count, gathered from yourself first — rather than at the person who caused the feeling. The conversation may still be worth having tomorrow, and it will go better from a place where you are not proving anything.",
    },
    {
      k: "p",
      t: "Pick a cue you will actually notice: a body signal or a behavior, not a time of day. *My jaw clenches.* *I catch myself checking my phone again.* *I start replaying it.* The cue is what makes the plan fire without you having to remember it.",
    },
    {
      k: "p",
      t: "Then one skippable question — *how’s the weather now?* — and after that, nothing. No signup, no streak, no *what’s next*, and no scoring of how you did. The question sits before the last screen deliberately, so the warm moment is still the one you leave on: how a thing ends is most of what you remember about it, and a practice that ended on the problem would be remembered as the problem.",
    },
    {
      k: "p",
      t: "That last point has one good trial behind it rather than a literature. In a randomized study of 682 colonoscopy patients, [Redelmeier, Katz and Kahneman (2003)](https://doi.org/10.1016/S0304-3959(03)00003-4) found that a gentler final minute made the procedure be remembered as less painful, and that those patients came back for repeat screening somewhat more often (OR 1.41). One trial, one marginal secondary result, and a procedure nothing like this — but it points somewhere, and the cost of ending warm is zero.",
    },

    { k: "h2", t: "Plans that are really arguments" },
    {
      k: "p",
      t: "**The step is a demand of someone else.** *Then I will explain to him why he was wrong* is not a step, it is the argument with a plan attached. Aim at something that is yours to do.",
    },
    {
      k: "p",
      t: "**The step is too big.** If it will not fit in today, it will not happen today. Shrink it until it is nearly too small, then take that.",
    },
    {
      k: "p",
      t: "**The step serves the story instead of the need.** Check it against the need you named. A plan that vindicates you but leaves the need unmet will not settle anything.",
    },
    {
      k: "p",
      t: "**The warmth gets skipped.** It is the most skippable-looking half of the step and the one with the best in-session evidence behind it. Give it the extra thirty seconds.",
    },

    {
      k: "try",
      title: "On paper, without the app",
      items: [
        "Write three lines: this is hard; anyone who cared about this would feel some version of it; then one line you would say to someone you like who was having this exact day. Read them slowly. If they will not land, write what you would say to a friend instead, and read that back.",
        "Write the need from [the step before](/read/learn) at the top of the page.",
        "Write three small steps that honor it — one for yourself, one with someone, one in your body. Choose one and cross out the others.",
        "Name the cue: the body signal or behavior that tells you this feeling is back.",
        "Write it once, in full: *If ___, then I will ___.* Read it aloud — plans that get rehearsed at least once are the ones that tend to hold.",
        "Stop there, and let the warm part be the last thing. If you want one line of stock-taking, take it now rather than after: is this lighter than it was, the same, or heavier?",
      ],
    },
    {
      k: "quote",
      t: "Warmth first, so the plan is something you are doing for yourself rather than something you are doing about yourself.",
    },
    {
      k: "p",
      t: "That is the whole turn. It takes a few minutes, and it does not fix your life; it gets one feeling named, allowed, understood, and answered with something small. Then you close it and go do the thing. The next feeling will want its own turn, and the wheel will be where you left it.",
    },
  ],
};

export const ESSAYS: Essay[] = [LOOK, LET, LEARN, LOVE];

export const getEssay = (slug: string) => ESSAYS.find((e) => e.slug === slug);

/** Index-page opening — kept short, so the four cards sit near the top. */
export const READING_INTRO: Block[] = [
  {
    k: "p",
    t: "Peace Muse is four steps, and the app walks you through them in a few quiet minutes. These pages are the long version — one essay per step, for anyone who would rather understand a thing before doing it, or who wants to run the practice on paper with no app at all.",
  },
  {
    k: "p",
    t: "Each essay says what the step is, what the evidence does and does not support, how it goes wrong, and how to do it without a screen. One incident runs through all four, a step further along each time, so you can watch a single turn from beginning to end.",
  },
];

/** The argument for the sequence — set after the cards, for readers who stay. */
export const READING_ORDER: Block[] = [
  { k: "h2", t: "Why this order" },
  {
    k: "p",
    t: "Each step sets up the next. Naming first, because a feeling with no name cannot be examined. Allowing second, because analysis attempted mid-fight comes out as prosecution. Then the why, and only from a step back, since the same question asked from inside the memory is rumination rather than reflection. Warmth last, because the ending is most of what gets remembered — and because kindness makes the plan that follows something you are doing for yourself.",
  },
  {
    k: "note",
    t: "An earlier version of this page said the order *is* the intervention. That was more than we can support, and it has been corrected. No study has tested the order of these four steps. The evidence is for the ingredients — naming, distance, warmth, a plan in if-then form — and where the sequencing of components has been tested elsewhere, in a randomized trial of four orderings of four cognitive-behavioral components in 282 adolescents, the order made no significant difference to outcomes. So treat this as a rationale we can explain rather than a result we can cite. If a different order works better for you, nothing here argues with that.",
  },
  {
    k: "p",
    t: "The shape borrows openly — from RAIN, from Plutchik’s wheel, from Nonviolent Communication, and from the book *The Dance of Love and Light* by Cory Harasha. [Where it comes from](/about#lineage) has the details.",
  },
  {
    k: "note",
    t: "Two things to hold on to while reading. Effect sizes across this literature are small, and most of the emotion-regulation work comes from lab studies using recalled or induced feelings — so this supports a reasonable, evidence-informed practice, and nothing stronger. Every claim in these essays links to its source, and [the short version of the evidence](/about#evidence) states the sizes plainly.",
  },
];
