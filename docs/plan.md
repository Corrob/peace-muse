# The next month: build it, and find out if it helps

**For:** Peace Muse (peacemuse.org) — Look / Let / Learn / Love
**Purpose:** One plan covering what to build next and how to know whether it
helps, interwoven, scoped to what two hands can actually do in about a month.
**Status:** Plan. Nothing here is built yet except where marked *(exists)* or
*(built)* — the latter meaning it was in this plan and has since shipped.
**See also:** [`research.md`](./research.md) constrains the flow — anything here
that touches the session shape has to survive it, and its §4 sets the
measurement rules this plan obeys. [`music.md`](./music.md) is a researched,
unbuilt piece that sits just past the end of this plan. [`vision.md`](./vision.md)
is the long view — the mission, and the shape of the thing at full size. This
plan takes precedence over it; if the gates below fail, most of that document is
moot.

---

## 0. The diagnosis, and the tension

**The practice is in better shape than the product.** The flow is evidence-
informed and carefully ordered, the copy has been worked, the reading pages are
real writing, and the whole thing is accessible and fast. What is missing is
everything between "this works when I open it" and "people open it."

Four gaps, in the order they bite:

1. **No moment of need.** The app is a URL. Distress does not arrive with a
   browser tab already open.
2. **No denominator.** Only finished turns are logged, so we cannot see where
   people quit — the most actionable number the app could produce, and it
   currently produces nothing.
3. **No way to hand it to someone.** The likeliest path to a person who needs
   this is another person, and there is no surface built for that handoff.
4. **One shape for every occasion.** Someone with ninety seconds and a pounding
   chest gets the same flow as someone doing a calm nightly review.

And one tension that shapes every measurement decision below. The app promises no
server, no account, no analytics, nothing leaves the device. That promise is
load-bearing — it is part of why this feels safe to open at 2am. Evidence of
helpfulness normally comes from watching a lot of people, and we have chosen not
to watch anyone.

The resolution is not to abandon the promise. It is to squeeze everything
possible out of methods that need no exception at all — watching twelve people in
person costs nothing and breaks nothing — and to make the one small disclosed
exception only where it buys something the others cannot.

**Rule for the whole document:** if what we collect ever changes, the privacy
wording changes *before* the behavior does. Never after.

---

## What "helpful" means here, and what we can honestly reach

| # | Claim | Reachable this month? |
|---|---|---|
| 1 | **Usable** — people can complete a turn without confusion | Yes, week 1 |
| 2 | **Felt** — a turn leaves people lighter than it found them | Yes, weeks 3–4 |
| 3 | **Acted on** — the plan actually happens | Partly, week 4 |
| 4 | **Better off** — days later, something is different | No. See §"Past the month." |
| 5 | **Reached** — anyone who needs this ever finds it | Started, week 2 |

Claim 4 is what "helpful" means in the strong sense, and it needs a control arm,
a validated follow-up measure, an IRB, and several hundred participants. That is
not a month of work and not a thing to plan around now. The honest position — the
one the app already takes — is that claim 4 rests on the cited literature, not on
our data, and that effects in that literature are small.

Claims 1, 2, 3 and 5 are all reachable, and together they are enough to know
whether to keep going.

---

## Week 1 — Watch twelve people, and ship the domain

Two things in parallel: the one that teaches the most, and the one that unblocks
everything else.

### Build: get it live *(built — the domain is up)*
Domain live at peacemuse.org, HTTPS, share cards verified, `sitemap.ts` submitted
to Google Search Console. The prerendering, canonical URLs, and `Article`
structured data already exist — this is the last mile. Until it is done, the
reading pages, which are the entire organic-discovery theory, are invisible, and
search indexing has a multi-week lag we should start now rather than later.

Search Console is server-side and involves no user data at all, so it costs
nothing against the privacy promise.

### Learn: twelve moderated sessions
Nothing on this page will teach as much per hour. No code required. Twelve
watched sessions surface nearly every usability failure that exists, and no
amount of telemetry finds the ones that matter most — the sentence someone reads
twice, the step where they say "wait, what is it asking me?"

**Recruit for range, not enthusiasm.** People who already like the idea will
complete anything. Aim to include: two who would never voluntarily open a
reflection app, two over 55, two on a small phone, one skeptic of anything that
sounds therapeutic, one who has been in therapy and can compare.

**Protocol.**

1. No explanation. Send the link, say "open this and do what it says," stop
   talking. Every word of setup you give is a word the real user will not have.
2. Think-aloud. Don't answer questions during the turn — write each one down.
   Every question is a copy bug.
3. Silence at the end. Let the final screen sit. Watch what they do with it.
4. Then, four questions: What did you think it would do before you started? Was
   there a moment you nearly stopped? What plan did you make, and will you
   actually do it? Who, if anyone, would you send this to?

**One spreadsheet row per person:** completed y/n; total seconds; longest
hesitation; every question asked aloud; whether the plan passes the specificity
test in `research.md` §3.3 ("If I feel my chest tighten during standup…" passes,
"I want to be more patient" fails); who they'd send it to.

### Gates — commitments, not observations

- **Fewer than 8 of 12 complete a turn unaided** → the flow is too long or too
  confusing, and week 2 becomes entirely about fixing that.
- **Fewer than half write a plan that passes the specificity test** → the Close
  step is decorative. This is the one component the literature says moves
  outcomes; a vague plan is a failed session even if the person enjoyed it.
- **Nobody names a person they'd send it to** → week 5 has no engine. Treat as a
  red flag about framing, not about the practice.

---

## Week 2 — Fix what week 1 found, and make it installable

### Build: fix the copy bugs first
Every question asked aloud in week 1 is a line of copy that failed. Fix those
before adding anything. This is unglamorous and it is the highest-value week of
the month if week 1 went badly.

### Build: PWA and offline *(manifest built; the service worker is not)*
A web app manifest and a service worker caching the whole app.

`app/manifest.ts` ships, with icons generated from the mark (`assets/icon.svg` →
`public/`), `start_url` on `/practice` rather than the front door, and iOS's own
tags in `app/layout.tsx`. **The service worker is still missing**, which means the
icon exists but offline does not — and Chrome wants a fetch handler before it
will offer to install. Finish that before calling gap 1 closed.

- **An icon on a home screen is the moment-of-need fix.** It is the difference
  between remembering a URL under stress and tapping a familiar mark. Gap 1,
  solved, for a day's work.
- **Offline is a real use case** — a plane, a bad signal, a hospital basement.
  There is no backend, so full offline capability is nearly free.
- It proves the privacy claim in a way words cannot: the thing runs with the
  network off.

### Build: keep the turn *(built)*
An optional "keep this" — the plan as text or as a `.ics` — so the session
survives closing the tab, with no account and nothing sent. This is also what
makes a turn showable to the one person someone might want to show it to.

"copy this turn" on the close screen copies the sentence and the plan together,
subordinate to the warm close per `research.md` §3.4. The card and the copied text
are built from one definition, so they can't drift.

---

## Week 3 — Make a turn produce a number

*(The local trial log exists — `lib/storage.ts` `TurnLog`, exported from the
About page via `SessionLog.tsx`. It records feeling, need, intensity, path,
duration, and the closing body check, and never records words.)*

Two gaps make it weaker than it needs to be. Both are small.

### Build: a commensurable pre/post item *(built)* — the highest-value code change
`intensity` is a 0–10 slider at Look. `weather` is a three-way
lighter/same/heavier read at the close. They are not on the same scale, so there
is no delta and no turn produces a number.

Add **the same 0–10 item at the close**, asked once, before the final warm
screen, exactly where the body check already sits. Every completed turn becomes a
within-person pre/post pair. One screen state, and it obeys `research.md` §4: one
item, not a scale, placed before the peak rather than after it. It can be the
slider returning with "and now?" rather than a second question — keep the
lighter/same/heavier read as the visible framing if that tests better. What
matters is that the two ends produce comparable numbers.

Built as the slider returning, and it **replaced** the three-way read rather than
joining it: asking both would have made the close a two-item scale, which §4
forbids at the end of a session. So lighter/same/heavier is now derived from the
delta and shown back as the answer, which costs nothing and keeps the warm
acknowledgements that were already there.

### Build: five named states in place of the 0–10 slider *(built)*
The slider asked people to tell a 6 from a 7 about their own anger, which nobody
can do reliably. The midpoints carried no shared meaning, so the same felt state
landed on different numbers for different people — and on different numbers for
the same person twice, which is exactly the noise a within-person delta cannot
afford.

Replaced with **five states, each with a plain description** — barely there,
present, clearly here, strong, gripping — as a native radio group at both ends of
the turn. Quicker to answer, the same meaning across people, and readable at a
glance by someone with no patience to spare. It stays one item at the close, so
§4 is still satisfied.

Three consequences, all handled:

- **The gate below moves to ≥ 0.5**, since one step is now a fifth of the range
  rather than a tenth. Holding the old ≥ 1.0 would have roughly doubled the
  effect size demanded and could have failed a session that was working.
- **The band thresholds rescaled** — strong/gripping (4–5) defer the writing,
  barely-there/present (1–2) go straight to understanding.
- **`scale` is stamped on every logged turn.** Rows written before the change
  carry no `scale` at all, so a missing value means the old 0–10 item and the two
  must never be pooled.

### Build: log the things that predict whether it worked
All structured, none of them words:

- **`completed`** — log abandoned turns with the step they died on. This closes
  gap 2 and is the most actionable number the app can produce. **Still the biggest
  hole in the log**, and the one item here that isn't a field: it needs a
  turn-start row and a `pagehide`/`visibilitychange` flush.
- `intensityEnd` — from above. *(built)*
- `planSpecific` — whether the plan has both a cue and an action, computable from
  what is already in state. *(built)*
- `revisit` — whether this turn started from a return check-in. *(built)*

### Learn: put it in front of twenty people
Send the link to a wider friendly group — not watched this time, just used — and
ask them to press "Copy my session log" and send it back. Aim for fifty logged
turns.

**Be clear about what this data cannot do.** Sampling bias is total: only people
who like you enough to press the button are in it. Use it to find bugs and form
hypotheses, never to make a public claim.

### Gate
Median within-person drop under **0.5 points on the five-state scale** across the
first fifty turns means the session is not delivering felt payoff, and the Love
step — per `research.md` §1.5, the only step with demonstrated in-session reward
— is the first place to look. (This was ≥ 1.0 when the item was a 0–10 slider;
it is the same stringency expressed on a fifth of the resolution. Only pool rows
carrying the same `scale`.)

---

## Week 4 — Did the plan actually happen?

*(The return check-in exists — `Practice.tsx` reads `loadLast()` and asks once
per plan whether it happened.)*

Per `research.md` §1.7, the action plan is the only component in the dismantling
study that moved symptoms at follow-up. **So whether the plan happened is the
most important number in the product**, and right now it is asked and thrown
away.

### Build: log the answer *(built)*
The check-in sets `answered` and moves on. Put the yes/no in `TurnLog`, joined to
the plan's own row, so we can ask which kinds of plans get kept — which feelings,
which needs, cue present or absent, plan specific or vague.

The join is by timestamp — `LastTurn.logAt` — since the answer arrives days later
with other turns possibly logged in between. Moving on without answering still
retires the question and records nothing, so a `null` means "not asked" and never
"said no".

### Build: let a small step just happen *(built)*
Some steps take five seconds. Scheduling "write the one question you need
answered" for tomorrow is ceremony around something already within reach, and the
calendar event is friction pretending to be support.

"I just did it" sits beside *Add to calendar* on the rehearse screen. Past tense
deliberately — "I'll do it now" would be one more intention, and the log has a
field for those already. Taking it marks the turn answered, so the check-in never
asks about a step the person told us they had taken.

It does **not** end the session. The turn continues to the closing read and the
warm screen, so the pre/post pair survives and `research.md` §1.6's ending is
still the last thing that happens. A step done in the room shouldn't cost the
person the end of their turn.

### Build: give the plan a way to come back *(built)*
`calendarLink()` exists but produces a bare reminder. Extend it into a proper
`.ics` plus a deep link back to the check-in, anchored to the cue the person just
named rather than to a fixed daily time.

`icsFor()` replaced it: one all-day event on the following day, carrying the whole
if-then as its title, with no invented clock time, no `RRULE` and no `VALARM`. No
new route was needed for the return link — `/practice` raises the check-in by
itself when a plan is unanswered.

The distinction is not aesthetic. The implementation-intention literature finds
larger effects for plans rehearsed at least once and anchored to a cue, so a
reminder tied to "before Thursday's standup" is part of the intervention. A 9am
daily ping is engagement machinery, and §"What we refuse" rules it out.

### Optional, if the week has room: flip a coin locally
`research.md` §4 names the priority experiment — the Learn prompt, current
phrasing versus distanced-why/abstract. It normally needs a backend.

It doesn't have to. Flip the coin in the browser, store the arm in
`localStorage`, put it in the log, and randomize **per session** so anyone who
returns is their own crossover comparison. A few lines, no promise broken, and it
is the difference between "we rewrote the copy and it feels better" and "we
rewrote the copy and the delta moved."

This is genuinely cheap, so it is worth doing — but it is a hypothesis generator
at this sample size, not a trial, and should never be described as one.

### Gate
Fewer than **25%** of returners reporting the plan happened means the Close step
produces plans people don't keep. Look at cue quality first — a plan with no
situational trigger is an intention wearing an if-then costume.

**Count only turns with `doneNow` false.** The rehearse screen now offers "I just
did it" for steps small enough to take on the spot — writing one line down, naming
one thing — and those turns record `planHappened: true` at once. They are a good
outcome and a bad denominator: this gate asks whether a plan survives the walk
home, and a step taken before the session ended never faced that test. Pooling
them would raise the number while telling us less.

---

## Week 5 — Give it to the people who hand things to people

Distribution for a free, no-account, no-ads tool is not marketing. It is one
person telling another, and week 1's last question already told us whether that
instinct exists.

### Build: a page for helpers
Therapists between sessions, school counselors, chaplains, recovery-group
sponsors, crisis-line volunteers giving someone something to do after the call
ends. These people hand out coping tools weekly and are starved for ones that are
free, private, secular-compatible, and honest about what they don't do.

A `/for-helpers` page: what this is, what it is not (the not-therapy language
already on the site is the most credible thing on it), the evidence at the level
a clinician would want, and explicit permission to copy, print, and adapt under
MIT. `research.md` §1.7 has a note that applies exactly here — perceived
credibility predicted symptom reduction while psychoeducation did not, which
argues for a checkable evidence page aimed at referrers.

### Build: the practice on paper
A one-page printable card — four steps, the wheels in miniature, the URL. Works
with no phone, in a waiting room, in a shelter. It is also the best proof
available that the practice is not the app.

`/read` already began this thought. The measure of success for a practice is not
app opens; it is people doing it.

### Learn: the one disclosed exception
Everything above measures people already here. Nothing says whether anyone
arrives, and for a free tool with no budget, reach is the binding constraint.

Add cookieless, aggregate, page-level analytics — Vercel Analytics or Plausible —
with **`/practice` excluded entirely**. This records that a page was served, not
what a person did inside a turn: no cookie, no device ID, no cross-session
identity, no path through the practice. The reading pages and the home page are
where reach is the question anyway.

Conditions: the README and `/about` privacy sections change **first**, saying
exactly this, and the exclusion of `/practice` is stated rather than implied. If
the wording cannot be made to sound honest, don't do it — the promise is worth
more than the numbers.

Then watch which of the four `/read` essays gets found, on what queries, and
whether anyone goes from an essay to `/practice`. That last conversion is the
whole theory of distribution.

---

## Past the month

In rough priority, once the above has said whether to keep going:

- **The ninety-second turn.** *(Partly exists — the flow already defers writing
  at high intensity.)* Make it explicit from the home screen: "I have a minute."
  Feeling → breath → one kind sentence → one step. The person in the most
  distress has the least patience and is exactly who this is for.
- **Before the hard thing.** Name the feeling you *expect*, find the need, make
  the if-then plan before walking in. Implementation intentions were designed for
  anticipated situations — this is arguably the highest-evidence extension
  available.
- **The nightly turn.** Calmer pacing, and the natural home for
  [`music.md`](./music.md) — 699 lines of researched spec that deepens a session
  that already works and does nothing for a session nobody starts. Ship it
  default-off and let the week-3 delta say whether it earns its place.
- **Plain language and Spanish.** The in-flow copy should be checked against a
  plainer standard; someone in distress reads several grades below their calm
  level. All content is static in `lib/` and the wheel vocabulary is data, so
  Spanish is architecturally cheap — but it needs a human translator, not a
  model.
- **Being the intervention someone else studies.** The only realistic route to
  claim 4. The assets already exist and should be maintained deliberately as
  such: an MIT license covering the practice text, a `research.md` written to be
  checkable, and a structured log carrying no written text, which means it can be
  shared with a researcher without an ethics problem. When the month is done and
  fifty turns are logged, a one-page note to two or three single-session-
  intervention research groups costs an afternoon. Worst case, no reply.

Deliberately deferred, not overlooked: **sync across devices** (needs accounts,
breaks the claim), **history and patterns** (valuable but invites the streak
psychology below; if ever built, local-only and it never scores anyone), **native
apps** (the PWA gets ~95% of the value for ~5% of the cost), and **anything with
an LLM in it** — that is a different product with a different risk profile, it
would break the no-words-leave-the-device promise everything else rests on, and
the practice works *because* it is fixed and predictable.

---

## What we refuse to do

Written down in advance, because these are the temptations that arrive precisely
when the numbers are disappointing.

- **No streaks, no badges, no daily nudge.** `research.md` §3.4 rules them out of
  the final screen on peak-end grounds, and they would make the app measure
  engagement instead of help. A practice someone uses four times in a hard year
  and never again may have worked perfectly.
- **No collecting written text, ever**, opt-in or otherwise. The observation, the
  cue, the custom step, and the friend-framing words stay on the device. This is
  the line that makes everything else credible.
- **No dark-pattern retention** — no email capture as a condition of the plan, no
  "you're on a roll," nothing effortful before the warm close.
- **No claiming an effect measured on people who like us.** The copy-paste log is
  for finding bugs, not for a landing page.
- **No metric that would make it rational to keep someone in distress.** If a
  number improves when someone feels worse and returns more, it is not a number
  we track.

---

## The month on one page

| Week | Build | Learn | Gate |
|---|---|---|---|
| **1** | ~~Domain live~~, Search Console | 12 moderated sessions | 8/12 finish unaided; half write specific plans |
| **2** | Fix week 1's copy bugs; ~~manifest~~ + **service worker**; ~~keep-the-turn~~ | — | It installs and runs with the network off |
| **3** | ~~Pre/post item~~ (~~now five named states~~); **log abandons** + ~~`planSpecific`~~ | 20 friendly users, 50 logged turns | Median drop ≥ 0.5 of 5 |
| **4** | ~~Log the check-in answer~~; ~~cue-anchored `.ics`~~; *(optional)* local coin flip | — | ≥ 25% report the plan happened |
| **5** | `/for-helpers`; printable card | Cookieless page analytics — **wording first** | An essay found on a real query |

Struck through is built. What's left in weeks 2–4 is the **service worker** (so the
installed icon actually works offline, and Chrome will offer to install at all) and
**abandon logging** (so the log has a denominator) — plus the copy fixes, which are
still waiting on the sessions that would tell us what to fix.

**In one line:** make it reachable at the moment of need, make a turn produce a
number, find out whether the plan happens, and hand it to the people who hand
things to people.

**The failure mode to watch for** is building week 5's interesting work before
week 2 has made anyone able to open the app twice — and building instrumentation
to confirm a problem twelve conversations already revealed.
