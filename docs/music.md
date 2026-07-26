# Music in the Practice: Research Findings & Design Spec

**For:** Peace Muse (peacemuse.org) — Look / Let / Learn / Love
**Purpose:** Whether and how to add music to the single-session flow, and where
music would make the session *worse*.
**Status:** Research synthesis + design spec. **Nothing here is built.** No audio
files, no playback code, no `public/` directory exist in the repo yet.
**Companion to:** [`research.md`](./research.md), which this document assumes and
does not restate.

---

## 0. Executive summary

Peace Muse is silent today. The only paced element in the practice is
`BreathEmber` — a CSS orb and a four-phase word cycle, mounted inside the `let`,
`soothe`, and `savor` screens.

Music can plausibly serve two different jobs here: helping a person *process* a
feeling, and helping them *act* on the plan the session produces. The literature
says these are not the same music, do not belong in the same place, and that one
of the two obvious placements is actively counterproductive.

Six findings drive the spec:

1. **The iso-principle — match the feeling first, then move it.** Music's
   regulatory effect improves when the opening selection approximates the
   listener's *present* valence and arousal rather than contradicting it.
2. **Mood-matching is the one genuinely risky idea in this document.** Sad music
   has been shown to *increase* measured depression, and music can scaffold
   rumination rather than relieve it. This finding constrains the design more
   than any other.
3. **Lyrics compete with the verbal work.** Words impair verbal memory and
   reading comprehension; instrumental music does not. Look, Learn, and Plan are
   all verbal tasks.
4. **The breath timing is already right.** `BreathEmber` runs at ≈5.26
   breaths/min, inside the 5–6/min resonance window that maximises HRV. It
   doesn't need retuning — but it does have a drift bug (§4.3).
5. **Warmth, not excitement, at the payoff step.** This follows directly from
   Kirschner et al. (2019), already load-bearing in `research.md` §1.5.
6. **Motivational music works — but on the action, not the reflection.** Which
   means it belongs *outside* the session, attached to the if-then plan.

**Single highest-value idea:** the takeaway song (§3) — a short motivating track
tied to the identified need, saved with the plan and played later, when the cue
actually fires. It gives music a motivational job without putting an activating
track on the closing screen, which peak-end reasoning forbids.

**Single largest risk:** the mood-matching track. §1.2 exists to constrain it.

---

## 1. Findings, and the rules they produce

Each finding ends in a design rule, so the spec in §2–§5 can be traced back to
something checkable.

### 1.1 The iso-principle — match, then move

Altshuler's iso-principle (1944) is the core technique of music-based mood
management: begin with music that expresses the listener's *current* affect, then
shift gradually toward the desired state. The stated rationale is that music's
efficacy in regulating emotion is enhanced when the initial selections convey
mood and arousal levels approximating the listener's present state — contradicting
the feeling at the outset tends to be rejected rather than absorbed.

Support exists for affect regulation in clinical populations, and experimental
work on emotion modulation after sadness induction has examined the sequencing
effect directly: the order of music with differing emotional valence does change
the resulting emotional state. But randomised comparisons of the iso-principle
against other music-listening approaches remain rare, particularly in
non-clinical samples.

**Honest reading:** well-motivated, mechanistically sensible, and consistent with
what Peace Muse already does at the Let step in words ("let the feeling be here").
Not settled. Treat as directional, exactly as `research.md` treats the Schleider
preprint.

**Rule:** the Let step may open with a short track matched to the emotion's
`temper`, which then resolves into calm. Never open with cheerful or contradicting
music over a hot feeling.

### 1.2 Mood-matched music is the risky idea — constrain it hard

Garrido & Schubert found that self-selected *sad* music produced significant
increases in depression — in ruminators **and** non-ruminators — and that for
people at risk of depression, music can heighten and prolong a negative state
rather than relieve it. The proposed mechanism is that music can facilitate
maladaptive regulation strategies, chiefly rumination and avoidant coping, which
reinforce the state they appear to soothe. Related work found depressive relapse
was predicted by reactivity to sad music in some participants.

This is not a fringe concern. Saarikallio & Gold's Healthy-Unhealthy Music Scale
exists because the unhealthy dimensions of musical engagement — avoidance,
rumination, mood-worsening — are real, measurable, and separable from the healthy
ones (social connection, mood enhancement, distractive relaxation).

Note how precisely this mirrors `research.md` §1.4: the difference between
reflection and rumination there was almost entirely perspective and construal
level. Here it is almost entirely *duration and direction of travel*. A matched
track that resolves is the iso-principle. A matched track that loops is a wallow.

**Rules:**

- The matching track is capped at **~45–55 seconds**.
- It **never loops**, and it **always** auto-resolves into the calm bed.
- It is **skipped entirely at high intensity** (band `high`, i.e. ≥ 8) — the state
  in which amplification is most likely, and the state in which the flow already
  routes the user toward settling the body first (`commitIntensity`,
  `Practice.tsx:221`).
- It is skipped at low intensity too (band `low`, ≤ 3) — there is little to match.
- It plays **at most once per session**. If the `weather` read comes back
  `heavier` and the user re-enters `let`, only the calm bed returns. Do not
  re-match a mood we are trying to move out of.

### 1.3 Lyrics compete with the verbal work

Music with lyrics measurably hinders verbal memory, visual memory, and reading
comprehension; instrumental music credibly does neither harm nor good on those
tasks. The interference is attributed to lyrics carrying speech information, which
draws on the same resources as verbal processing. A twist worth noting:
participants were aware of the lyric cost, but *instrumental* music was sometimes
perceived as beneficial when it was not — so intuition over-rates it.

Peace Muse's Look and Learn steps are lexical tasks — choosing the exact word on a
two-ring wheel. The Plan step is a writing task. The Observation step is a writing
task.

**Rules:**

- **v1 is instrumental throughout.** No sung words, no wordless voice.
- Silence on `look`, `intensity`, `observation`, `distance`, `learn`, and `plan`.
- The `Track` type carries a `hasWords` flag anyway — always `false` in v1 — as an
  enforced guard so a future addition cannot regress a word-bearing track onto a
  verbal screen.

### 1.4 The breath timing is already correct

Breathing at roughly 0.1 Hz — 6 breaths/min — evokes coherent oscillation across
physiological systems, maximising heart rate variability and cardiorespiratory
synchronisation; 5.5–6/min is the commonly cited resonance window for adults.
Relaxation and breathwork music is conventionally written at 50–70 BPM for the
same reason, and music with a slow steady pulse near resting heart rate is
associated with slowed breathing and parasympathetic engagement.

`BreathEmber`'s phase table is 4000 + 1200 + 5000 + 1200 = **11,400 ms**, or
**≈5.26 breaths/min**. That is inside the window. It was chosen well and should
not be changed to chase a rounder number.

**Rules:**

- Do not retune the breath.
- Keep the audio **beatless** — drones and pads with slow swells, no pulse. This
  is what makes "the music and the orb are out of step" structurally impossible,
  and it also denies the matching track the driving quality that turns
  mood-matching into mood-amplification (§1.2).
- Fix the existing drift bug first (§4.3).

### 1.5 Warmth, not excitement, at the payoff step

This follows from a finding already central to `research.md` §1.5: in Kirschner
et al. (2019), self-compassion produced reduced heart rate, reduced skin
conductance and raised HRV, and the *positive-excitement* control produced the
self-report benefits **without** the physiological soothing signature. Peace Muse
already stakes its longest step on that distinction.

Adding music to compassion practice is consistent with it: background music with
loving-kindness meditation evoked more **low-arousal** positive and prosocial
emotion without making the meditation harder. Single-session receptive music
therapy has reduced anxiety and produced measurable relaxation (lower heart and
respiratory rate) — with the honest caveat that brief interventions' effects were
not sustained at follow-up, which is the same ceiling `research.md` §1.9 already
accepts.

**Rules:**

- The Soothe/Love track is slow, warm, low-arousal. Soothing, **not** uplifting.
- Reject anything triumphant, cinematic, or building toward a peak. That is the
  excitement control, and it is the failure mode.
- Nothing energetic may play on `close`. Peak-end (`research.md` §1.6) means the
  terminal impression stays warm.

### 1.6 Motivational music works — on the action, not the reflection

Higher-tempo music with a strong rhythm raises arousal and is used to "psych up":
it is associated with increased self-efficacy, greater use of mental skills, and
higher reported activation and motivation. Beat accentuation, tempo
synchronisation, and *personally preferred* selection are the levers.

That preference lever cuts against a fixed catalogue. Self-chosen music
outperforms researcher-chosen music on several outcomes — it enhances pain
endurance and reduces subjective pain regardless of genre or cultural background,
and self-selected music has been linked to raised state mindfulness which in turn
predicted lower anxiety. Interestingly, *researcher*-chosen classical music
produced more parasympathetic activation, so the advantage is not uniform: chosen
music wins on engagement and agency, prescribed music can win on physiology.

**Reading for Peace Muse:** a curated catalogue is the weaker option for
motivation specifically, and the app cannot offer a personal library without a
server and a privacy rewrite. But it *can* let the user take a track away, keep
it, and use it on their own terms — which recovers some of the agency effect.

**Rule:** the motivating track is a **takeaway attached to the plan**, not a
session screen. See §3.

### 1.7 The register table

| Role | Where | Feel | Length | Words |
|---|---|---|---|---|
| `meet` | `let`, mid band only, once per session | matched to `temper`, beatless, unresolved → resolving | 40–55s | none |
| `settle` | `let`, after `meet`, loops | beatless drone/pad, slow 10–14s swells | 3:30 loopable | none |
| `warm` | `soothe`, `love`, `savor`, `close` | 60–70 BPM feel, soft, low-arousal | 100–140s | none |
| `carry` | offered at `plan`, played later | forward-moving, tuned per need | 75–90s | none |

---

## 2. The cue map — what plays on each screen

| Step | Audio | Why |
|---|---|---|
| `return` | silent | it's a question, and it precedes any consent to sound |
| `look` | silent | lexical task; Look must stay short (`research.md` §1.2) |
| `intensity` | silent | — |
| `observation` | silent | writing task |
| `let` | **sound offer** → `meet` (mid band, once) → crossfade to `settle` | §1.1; the one low-effort screen where asking costs nothing |
| `distance` | `settle` fades out over 1.5s | the highest-value cognitive step (`research.md` §1.4) — protect it |
| `learn` | silent | needs wheel is a lexical task |
| `soothe` | `warm` fades in | §1.5 — the payoff engine |
| `love` | `warm` continues | unbroken |
| `savor` | **sound offer** (if not yet asked) → positive `warm` | the branch that skips `let` entirely |
| `plan` | `warm` fades to silence; **"Take a song with you"** offers `carry` | plan text needs full attention; the song is for later |
| `weather` | silent | one-item measure |
| `close` | `warm` returns, quiet | ends warm, nothing effortful, nothing energetic |
| re-entering `let` from `weather: heavier` | `settle` only, never `meet` | §1.2 |

**Levels.** Master default **0.35** — deliberately quiet; this app gets used at
2am. Per-role multipliers: `settle` 0.6, `meet` 0.85, `warm` 0.8, `carry` 1.0.
Fades: in 2000 ms, out 1500 ms, crossfade 2500 ms.

**Consent.** Sound is **off by default** and requires one explicit tap. It is
offered on `let` (or `savor`), never on `look` — Look stays short — and never on
`close`, which must stay free of anything effortful. Once answered, the choice is
remembered and a mute control lives in `TopBar` from then on.

---

## 3. The takeaway song

At the `plan` step, beside the existing Schedule-it / Copy / "I've read it"
controls, a subordinate affordance: **"Take a song with you."** It picks a `carry`
track matched to the chosen **need** — not the emotion, because the plan serves
the need — previews it, and offers a plain download of the same-origin file. The
track key is written into `peacemuse:last`, so `ReturnScreen` can offer it again
alongside "Did it happen?".

Why this placement is the right one:

- Implementation intentions work better when the plan is **rehearsed** and the cue
  is **salient** (`research.md` §1.7). A song attached to the plan is a second,
  portable cue — one that lives in the user's own device rather than in a screen
  they have closed.
- It puts the motivating music where the *action* is, which is the only place
  §1.6 supports it.
- It keeps the closing screen warm. An activating track on `close` would trade
  against the peak-end finding that `research.md` §1.6 calls the highest-leverage
  surface in the product.

Carry tracks are tuned per need rather than uniformly energetic. A Rest plan must
not arrive at 130 BPM:

| Need | Carry register |
|---|---|
| Connection | warm, open, mid-tempo, inviting |
| Autonomy | steady, spine-straight, decisive |
| Peace | unhurried but forward — walking pace |
| Clarity | clean, uncluttered, one clear line |
| Honesty | plain, unadorned, a little exposed |
| Mattering | rising, dignified, not triumphant |
| Rest | slow, permission-giving, no urgency |
| Lightness | playful, buoyant, quick without pressure |

---

## 4. Proposed implementation

*Specification for whoever builds this. None of it exists yet.*

### 4.1 New files

**`lib/tracks.ts`** — the catalogue, kept out of `lib/content.ts` so that file
stays about the practice's language.

```ts
export type TrackRole = "meet" | "settle" | "warm" | "carry";

export interface Track {
  key: string;              // also the filename stem
  title: string;            // shown if the user asks what's playing
  role: TrackRole;
  seconds: number;
  temper?: Temper;          // meet, warm
  needKey?: string;         // carry
  loop?: boolean;           // settle only
  hasWords: boolean;        // always false in v1 — an enforced guard (§1.3)
  credit: string;
}

export const TRACKS: Track[] = [ /* … */ ];

/** Same-origin path: public/audio/<key>.m4a */
export function trackSrc(t: Track): string;

/** Deterministic given (role, ctx, rotation). Client-side callers only. */
export function trackFor(
  role: TrackRole,
  ctx: { temper?: Temper; needKey?: string; rotation?: number }
): Track | null;
```

`trackFor` must never run during SSR or first render. Variety comes from a
`rotation` integer read from `localStorage` inside an effect. This is the same
hydration-determinism care already taken in `Wheel.tsx:46`, where SVG coordinates
are rounded via `toFixed(2)` specifically to avoid Node/browser divergence. In
practice it is safe by construction — the first rendered step is `look` or
`return`, and neither has audio.

**`lib/audio.ts`** — a dependency-free playback singleton. Two
`HTMLAudioElement`s (A/B) for crossfade, with volume ramped in
`requestAnimationFrame`. No Web Audio: it avoids the `AudioContext` unlock dance
and keeps the repo's three-dependency ethos intact.

```ts
export function isEnabled(): boolean;
export function enable(): Promise<void>;   // must be called inside a user gesture
export function disable(): void;
export function play(src: string, opts: { loop?: boolean; gain?: number; fadeMs?: number }): void;
export function stop(fadeMs?: number): void;
export function onEnded(cb: () => void): () => void;  // drives meet → settle
export function setMaster(v: number): void;
export function teardown(): void;
```

Hard requirements:

- `preload="none"`. A file is fetched only after opt-in, and only when its screen
  is reached. Prefetching the next role during a screen is optional.
- The first `play()` happens synchronously inside the opt-in tap (iOS/autoplay
  policy).
- **Every failure is a no-op.** A 404, a decode error, a rejected `play()`
  promise — all swallowed silently. Audio must never block, stall, or interrupt
  the flow. This is the most important invariant in the file.
- `teardown()` on unmount and on navigation away from `/practice`.

**`components/SoundOffer.tsx`** — the opt-in. One tap, subordinate styling
(`.btn-text`), rendered on `let` and `savor` only and only until answered. The
copy should say plainly that the music is instrumental and AI-generated.

**`components/useSceneAudio.ts`** — owns the cue map from §2, the "meet plays at
most once" latch, and the `meet` → `settle` handoff via `onEnded`. Keeping the map
here is what stops `Practice.tsx` (already 1543 lines) from growing further.

### 4.2 Changes to existing files

**`lib/storage.ts`**

- A third key, `peacemuse:sound` → `{ on: boolean; master: number; rotation: number }`,
  with `loadSound()` / `saveSound()` — SSR-guarded and `try`/`catch`'d like every
  other accessor in the file.
- `LastTurn` gains `carryTrack?: string`.
- `TurnLog` gains `sound: boolean` and `carried: boolean`. Structured only, no free
  text — consistent with the header comment at `storage.ts:71`. **The `cols` array
  in `logAsText()` (`storage.ts:141`) must be updated to match**, or the TSV header
  silently desynchronises from its rows.

**`components/Practice.tsx`** — one hook call rather than a block of effects:

```ts
useSceneAudio(step, { temper: emotion?.temper, band, needKey, revisitedLet });
```

Plus a mute toggle in `TopBar` (`Practice.tsx:593`), visible only once sound is on,
keyboard reachable, using `aria-pressed` like the file's other toggles; and the
"Take a song with you" affordance in `PlanScreen` (`Practice.tsx:1241`). Nothing is
added to `CloseScreen`.

### 4.3 `BreathEmber` — fix the drift first

`components/BreathEmber.tsx` has a real bug that should be fixed before any audio
is layered onto it. The JS phase table totals **11,400 ms**; the CSS is
`animation: breathe 11s` (`BreathEmber.module.css:14`). Worse, the keyframe *shape*
disagrees too: the orb holds full scale from 36% to 64% and contracts over the
remaining 36% (≈4.1s), while the table says the exhale is 5s beginning at 45.6%.
Word and orb are out of step from the first cycle, then drift a further ~400 ms
per cycle on top.

**Fix by deleting the CSS animation and driving the transform from the same
timer**, so the phase table is the single source of truth by construction:

- On each tick, set `transform: scale(...)` with `transitionDuration` equal to that
  phase's duration and per-phase easing (`ease-out` in, `ease-in` out; hold and
  rest carry no change).
- Keep the reduced-motion branch exactly as it is — static `scale(0.9)`, no timer,
  the single line of copy.
- Add optional props `cycleMs?: number` and `onPhase?: (name: string) => void`,
  scaling the four phase weights proportionally. All three existing prop-less call
  sites keep working unchanged.

This removes the whole class of bug and leaves the door open for a breath-locked
track later (§6) without revisiting the component.

### 4.4 Assets

`public/` does not exist yet; create `public/audio/`.

Serving from `public/audio/` is what keeps the privacy promise **literally** true:
same-origin, no third party, nothing about what was played recorded anywhere.

Encoding: **AAC in `.m4a`**, universally supported, so no `<source>` fallback
logic is needed. Mono 64 kbps for `meet` and `settle`; stereo 96 kbps for `warm`
and `carry`.

| Role | Count | Each | Bytes |
|---|---|---|---|
| `meet` | 6 (3 tempers × 2) | ~50s mono | ~2.4 MB |
| `settle` | 3 | ~3:30 mono | ~5.0 MB |
| `warm` | 8 (4 tempers × 2) | ~2:00 stereo | ~11.5 MB |
| `carry` | 8 (one per need) | ~85s stereo | ~8.2 MB |
| **total** | **25** | | **~27 MB** |

Comfortably inside a single month of a Suno subscription (100+ generations), with
room to produce several candidates per slot and keep only the best.

---

## 5. Production spec

Generate 3–5 candidates per slot and keep one. Curate by ear against the rules in
§1 — a track that is beautiful but wrong for its role is a reject.

**Universal prompt spine:**
`instrumental, no vocals, no drums, no percussion, beatless, ambient, soft
dynamics, no build, no drop, natural decay, warm analog texture`

**`meet` — matched, then resolving (40–55s)**

- *hot* (Anger, Disgust): `low cello drone, tense minor second, restrained, no
  release for 20 seconds, then the dissonance resolves down to an open fifth,
  slowing, beatless, instrumental`
- *anxious* (Anxiety, Confusion): `high shimmering tremolo strings, unsettled,
  hovering, then the tremolo widens and slows into a single sustained warm pad,
  beatless, instrumental`
- *tender* (Sadness, Hurt): `solo felt piano, sparse, spacious, unhurried, minor
  key softening toward major, sustain pedal, room tone, beatless, instrumental`

The resolution is not decoration — it is the mechanism (§1.1) and the guardrail
(§1.2). A candidate that stays unresolved to the end is a reject, however good it
sounds.

**`settle` — the breath bed (3:30, loopable)**

`beatless ambient drone, one slow swell rising and falling roughly every twelve
seconds, warm low strings and soft synth pad, no melody, no percussion, no
progression, seamless, instrumental`

Trim to a clean loop point and confirm the seam is inaudible before shipping.

**`warm` — the payoff (100–140s, one per temper)**

`slow warm instrumental, 64 BPM feel, felt piano and soft strings, major key,
gentle, unhurried, no build, no climax, soothing not uplifting, no percussion,
room tone, instrumental`

**`carry` — the takeaway (75–90s, one per need)**

Start from `warm instrumental, steady pulse, forward-moving, uplifting without
being frantic, no vocals`, then add the need's register from §3. Light percussion
is permitted here — this is the one role where it helps — but keep it under
~120 BPM. This is Peace Muse, not a gym app.

**Post-processing** (`ffmpeg`; adds no project dependency):

1. Trim silence; set a clean fade-in and fade-out.
2. Normalise to a consistent perceived loudness — target around **−20 LUFS**,
   deliberately quiet, since these play under text late at night.
3. `-c:a aac -b:a 64k -ac 1` (`meet`, `settle`) or `-b:a 96k -ac 2` (`warm`,
   `carry`).
4. Name the file to match the catalogue's `key`.

---

## 6. Copy, privacy, and licensing consequences

Adding audio changes what the app ships, so the honesty surfaces have to move
with it — the README's own standard: *"the wording above will change before the
behaviour does."*

- **`README.md`, Privacy** — document the third `localStorage` key
  (`peacemuse:sound`), and state that audio ships with the site, is requested from
  no one else, and that nothing about what was played is recorded.
- **`README.md`, Accessibility** — sound is opt-in, never autoplays, is muteable
  from every screen, and carries no information the text does not already carry.
- **`README.md`, Structure** — `public/audio/`, `lib/tracks.ts`, `lib/audio.ts`.
- **`app/about/page.tsx#privacy`** — the same three points in the page's voice, and
  a plain disclosure that the music is AI-generated.
- **`app/about/page.tsx#evidence`** — optionally an iso-principle line with its
  caveat, matching the existing `EVIDENCE[]` shape and its honest-effect-size
  convention. Given §1.1's thin randomised base, "directional" is the strongest
  claim available.
- **`LICENSE`** — MIT currently covers the practice text and vocabulary as well as
  the code. Audio needs a scope note, and the reasoning is not simple:
  - Suno's paid tiers grant commercial rights to outputs.
  - The 2026 terms shifted the framing from *ownership* to *granted commercial
    rights*, with Suno remaining the nominal author and the user holding a
    perpetual licence to exploit.
  - Suno does not indemnify users against third-party infringement claims.
  - Suno's own documentation states that music made entirely with AI would not
    qualify for copyright protection, since writing a prompt is not authorship.

  So the honest statement is a **usage grant for this site plus a credit line** —
  not a copyright assertion, and not a blanket MIT grant that the repo is not in a
  position to give. **This is a judgement call for the project owner, not a
  technical decision.**

---

## 7. Trial instrumentation

`research.md` §4 already defines the test plan and `TurnLog` is already the
instrument. Adding `sound: boolean` lets the existing `weather` read answer "does
sound change how the session lands?" at no cost to the user — no new question, no
rating prompt, nothing added to the close screen. `carried: boolean` measures
uptake of the takeaway.

`LOG_CAP`, the structured-only rule, and `research.md` §4's constraint — *do not
build retention machinery to measure retention* — all stay intact.

---

## 8. Acceptance checklist

Manual; there is no test runner in the repo and adding one is a separate concern.
Two notes: `npm run lint` is currently broken (`next lint` with no ESLint config
and no `eslint` dependency), and `npm run dev` serves on **port 4820**.

1. `npm run build` clean, still fully static-prerenderable.
2. **Silent by default** — a whole session start to finish with zero requests to
   `/audio/*`.
3. Opt in at `let`, mid band: `meet` plays once, never loops, crossfades into a
   seamlessly looping `settle`.
4. High band (≥ 8) skips `meet`. Low band (≤ 3) gets no `meet`, and `BreathEmber`
   stays absent exactly as today.
5. `distance` fades out; `learn` and `plan` are silent.
6. `soothe` → `warm`, unbroken through `love`.
7. `plan` → the need-matched `carry` track previews and downloads. `close` →
   `warm`, quiet, nothing new to do.
8. `weather` → `heavier` → re-entering `let` replays `settle`, **never** `meet`.
9. Positive branch: `savor` offers sound and plays the positive `warm` track.
10. Mute in `TopBar` is instant and survives a reload; no autoplay before a
    gesture, no console errors.
11. `backFor` navigation never restarts or double-plays a track.
12. **Failure path:** delete one audio file — the session completes normally with
    nothing surfaced to the user.
13. `BreathEmber` word and orb stay in step for 5+ minutes; the reduced-motion
    fallback is unchanged.
14. Keyboard-only pass end to end, then an axe-core pass, per the README's
    standing commitment that regressions here are bugs.
15. `logAsText()` header width matches its rows after the new `TurnLog` fields.

---

## 9. Out of scope

Recorded so they are not silently assumed in later:

- **Breath-locked tracks.** Authoring `settle` tracks with an audible swell every
  10–12s, declaring the cycle in track metadata, and letting the orb adopt the
  track's timing would be more striking — but Suno's tempo accuracy is unreliable
  and every track would need verification by ear. Revisit only if the beatless
  version proves too plain; the props in §4.3 keep it cheap.
- Sung words, wordless voice, and lyric captions.
- A test runner and CI.
- Any track selection requiring a server, a model call, or an external host.
- A user-supplied music library. It would recover the self-selection advantage in
  §1.6, and it is incompatible with the app's current architecture and promises.

---

## 10. Cautions

- Everything in §1 carries the same ceiling `research.md` §5 already names: small
  effects, mostly from lab paradigms. Music is a *modifier* of a session that
  works or doesn't work for other reasons. It is not a mechanism of its own here.
- §1.2 is the one place where a plausible-sounding feature could make someone
  measurably worse. The constraints there are requirements, not preferences — the
  same standing as the self-compassion escape hatch in `research.md` §3.2.
- The iso-principle's randomised evidence base in non-clinical populations is
  thin. If the matching track cannot be made to resolve convincingly, shipping
  `settle` alone is a legitimate and safer outcome.
- Music is additive only. Every screen must carry its full meaning in text, for
  users who never turn sound on — which, given the default, will be most of them.
- Sound arriving unbidden at 2am is its own small harm. Off by default, explicit
  opt-in, quiet master level, and instant mute are not polish.

---

## 11. References

Altshuler, I. M. (1944). The past, present and future of musical therapy. In
E. Podolsky (Ed.), *Music Therapy*. New York: Philosophical Library. *(Origin of
the iso-principle; cited via the sources below.)*

Garrido, S., & Schubert, E. (2015). Moody melodies: Do they cheer us up? A study
of the effect of sad music on mood. *Psychology of Music, 43*(2), 244–261.
https://doi.org/10.1177/0305735613501938

Garrido, S., & Schubert, E. (2015). Music and people with tendencies to
depression. *Music Perception, 32*(4), 313–321.

Garrido, S., Eerola, T., & McFerran, K. (2017). Group rumination: Social
interactions around music in people with depression. *Frontiers in Psychology, 8*,
490. https://doi.org/10.3389/fpsyg.2017.00490

Groarke, J. M., & Hogan, M. J. (2019). Does listening to music regulate negative
affect in a stressful situation? Examining the effects of self-selected and
researcher-selected music using both silent and active controls. *Applied
Psychology: Health and Well-Being, 12*(2), 288–311.
https://doi.org/10.1111/aphw.12185

Kirschner, H., Kuyken, W., Wright, K., Roberts, H., Brejcha, C., & Karl, A.
(2019). Soothing your heart and feeling connected. *Clinical Psychological
Science, 7*(3), 545–565. *(Also cited in `research.md` §1.5.)*

Leslie, G., et al. (2019). Engineering music to slow breathing and invite relaxed
physiology. arXiv:1907.08844. https://arxiv.org/abs/1907.08844

Loui, P., et al. (2022). Music listening and stress recovery in healthy
individuals: A systematic review with meta-analysis of experimental studies.
*PLOS ONE.* https://pmc.ncbi.nlm.nih.gov/articles/PMC9205498/

Lowe-Brown, X., Glasser, S., Wadley, G., & Koval, P. (2026). Personalised
affect-regulation playlists: A pre-registered experimental test of the iso
principle in the general population. *Musicae Scientiae.*
https://doi.org/10.1177/10298649261421187

Saarikallio, S., Gold, C., & McFerran, K. (2015). Development and validation of
the Healthy-Unhealthy Music Scale. *Child and Adolescent Mental Health, 20*(4),
210–217. https://doi.org/10.1111/camh.12109

Starcke, K., & von Georgi, R. (2021). Emotion modulation through music after
sadness induction — the iso principle in a controlled experimental study.
*International Journal of Environmental Research and Public Health, 18*(23),
12486. https://pmc.ncbi.nlm.nih.gov/articles/PMC8656869/

Starcke, K., Gebhardt, S., & von Georgi, R. (2026). Music listening according to
the iso principle in patients with mood disorders. *Psychology of Music.*
https://doi.org/10.1177/03057356261427384

Vlemincx, E., et al. (2022). Singing at 0.1 Hz as a resonance frequency
intervention to reduce cardiovascular stress reactivity? *Frontiers in
Psychology.* https://pmc.ncbi.nlm.nih.gov/articles/PMC9091602/

Vuilleumier, P., et al. (2024). Impact of music-based interventions on subjective
well-being: A meta-analysis of listening, training, and therapy in clinical and
nonclinical populations. *Frontiers in Psychology, 16*, 1608508.
https://doi.org/10.3389/fpsyg.2025.1608508

Vuong, V., et al. (2025). Self-chosen music as a contributor to music-induced
analgesia across diverse socio-cultural backgrounds: A crossover randomised
controlled trial. https://pmc.ncbi.nlm.nih.gov/articles/PMC12330777/

Xu, X., et al. (2024). The impacts of background music on the effects of
loving-kindness meditation on positive emotions. *Behavioral Sciences, 14*(3),
204. https://doi.org/10.3390/bs14030204

*Effect of single session receptive music therapy on anxiety and vital parameters
in hospitalized COVID-19 patients: A randomized controlled trial.* (2022).
*Scientific Reports, 12*, 2471. https://doi.org/10.1038/s41598-022-07085-8

*Should we turn off the music? Music with lyrics interferes with cognitive tasks.*
(2023). *Journal of Cognition, 6*(1), 25. https://doi.org/10.5334/joc.273

*Comparing the effects of self-selected music versus predetermined music on
patient anxiety prior to gynaecological surgery: the MUANX randomized controlled
trial.* (2021). *Trials, 22*, 535. https://doi.org/10.1186/s13063-021-05511-2

*Put some music on: The effects of pre-task music tempo on arousal, affective
state, perceived exertion, and anaerobic performance.* (2023). *Music & Science, 6*.
https://doi.org/10.1177/20592043231174388

*Exploring the use of music to promote physical activity: From the viewpoint of
psychological hedonism.* (2023). *Frontiers in Psychology, 14*, 1021825.
https://doi.org/10.3389/fpsyg.2023.1021825

Suno. *What rights do I have with a paid subscription?*
https://help.suno.com/en/articles/9601665

*Suno adjusts AI music ownership terms after Warner Music partnership.* (2025).
Music in Africa.
https://musicinafrica.net/magazine/suno-adjusts-ai-music-ownership-terms-after-warner-music-partnership/
