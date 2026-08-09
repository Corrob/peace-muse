# Panel review of the home page

**For:** [`app/page.tsx`](../app/page.tsx) and
[`app/home.module.css`](../app/home.module.css) — the screen at peacemuse.org,
reviewed as it renders rather than as it reads in source.
**Purpose:** hold what thirteen independent reviewers found on the one screen
that stands between a person and the practice, ranked by how many of them found
it, and record what was done about each finding.
**Status:** first round complete, and every finding marked *Done* is in the repo
and re-measured. The panel is defined here so it can be re-run after week 1 of
[`plan.md`](./plan.md), when twelve real people have been watched opening this.
**See also:** [`book-review.md`](./book-review.md) is the same method against the
book plan, and lends this panel its six reader personas.

---

## Method

Thirteen reviewers, each given the rendered page — screenshots at 320×568,
360×640, 390×844 and 1440×900, the DOM, the accessibility tree, and the two
files above. None could see any other's response. Each was told to be blunt, to
name the element, and that praise padding was not wanted.

Where a finding could be measured, it was measured, and the number is in the
finding. The page is forty words long; opinion about forty words is cheap, and a
contrast ratio is not.

Convergence is the signal. A point one reviewer makes is an opinion. The same
point reached independently by four, from four different directions, is a
property of the page.

### The panel

**Experts (7).** An accessibility specialist who uses a screen reader daily,
auditing against WCAG 2.1 AA. A clinical psychologist and single-session-
intervention researcher, on safety architecture at the entry point. A therapist
in private practice, asked the one question that matters for
[`plan.md`](./plan.md)'s third gap: *if I write this URL on a card, what does my
client see?* A privacy engineer who reviews consent copy for a living. A
plain-language specialist in health communication for distressed readers. A
brand and type designer, on the mark, the aura and the typographic scale. A
landing-page critic hostile to the wellness genre, asked for the most damaging
honest review available and then for what survived it.

**Reader personas (6).** The same six as [`book-review.md`](./book-review.md),
unchanged, so findings can be compared across the two artifacts: the retail shift
manager at 11pm; the engineer hostile to psychology citations; the retired
teacher, paper-only and widowed two years; the 29-year-old two years into weekly
therapy; the parent who reads in ten-minute fragments; the student on an
eleven-week campus waitlist.

Three seats from the book panel were retired and two added. The developmental
editor and the KDP self-publisher have no artifact here — there is no manuscript
and no store page. Their seats went to the accessibility specialist and the
privacy engineer, because a landing screen is a rendering and a promise, and
those are the two things the book panel had no one to check. The therapist stayed:
the handoff is exactly what a home page is for.

---

## Findings, by convergence

### 1. The page promised "nothing saved," and the app saves two things
**Four reviewers. Two named it their single highest-value change.**

Under the Begin button: *Free · private · nothing saved or sent*.
[`lib/storage.ts`](../lib/storage.ts) writes two things to `localStorage` — the
last turn, and the trial log — which the README's own Privacy section documents
in detail. The claim on the home page was not a simplification of that. It was
the opposite of it.

> "I'd have believed it, and then I'd have found out. That's worse than never
> promising." — privacy engineer

The engineer persona found the proof without being told where to look: a
returning visitor with an unanswered plan is met on the very next screen by
*"Welcome back — last time, you moved from ⟨their feeling⟩ toward ⟨their need⟩."*
One tap after being told nothing is saved.

The SSI researcher put the cost in the project's own terms: the promise is
load-bearing precisely because this gets opened at 2am, and the README commits to
changing the wording *before* the behavior, never after. This was the wording
already lagging.

**Done:** the line now reads *Free · private · nothing leaves your device* —
which is true, is the promise the architecture actually makes, and survives the
return screen.

### 2. The route to real help was below the fold on every common phone
**Accessibility specialist, SSI researcher, and two personas.**

The README says every screen keeps a route to real help one tap away. On the home
page that route is the footer link to `/about#care`. Measured, before:

| Viewport | Content height | "Not a substitute for care" |
|---|---|---|
| 320×568 | 793px | below the fold |
| 360×640 | 775px | below the fold |
| 390×664 *(iPhone 13, Safari chrome)* | 748px | below the fold |
| 414×736 | 780px | below the fold |
| 1440×900 | 905px | visible, page still scrolled 5px |

> "One tap away, behind one scroll, is two." — SSI researcher

The student, who is the reader this link exists for: "I wouldn't scroll. There's
a button in the middle of the screen and it's glowing."

The designer traced the cause and defended it: the page's vertical rhythm is
built from fixed pixel values and clamps whose *floors* were still generous —
48px of top padding, a 22px eyebrow gap, 30px minimums under the tagline and
above the button — so a short screen paid full price for spacing tuned on a tall
one.

**Done:** every vertical value on the page is now a clamp whose floor is set by
the 320×568 case and whose ceiling is what it was, so tall screens are unchanged.
The halo takes a third size below 660px, and the headline — sized off *width*,
so on a short-but-wide screen it was the one block that never gave anything back
— now has a short-screen scale. Re-measured: no scroll at 320×568, 360×640,
390×664, 414×736, 390×844, 768×1024, 1440×900 or 1920×1080, and the care link is
above the fold in all eight.

### 3. The only description of the practice was hidden from screen readers
**Accessibility specialist, plain-language specialist, designer.**

The four words that name the whole practice sat in a `<div aria-hidden="true">`.
Dumped from the accessibility tree, the entire page came to: the brand line, the
headline, the tagline, *Begin*, the privacy cue, three links. A screen-reader
user could not learn from this page that the practice has four steps, or what
they are — though the words are in the `<title>`, the share card, and the site's
own name for itself.

The designer found the same element failing sighted readers for a different
reason: it was built as a *color key*, and there was nothing on the page for it
to be a key to. The mark it explains is decorative, unlabeled, and rotating.

> "Four colored dots and four words with no verb between them. It's a legend for
> a chart that isn't there." — landing-page critic

**Done:** it is now an ordered list — four steps, in order — with the swatch
marked decorative and the word left as content. The accessibility tree now
carries a list of four: Look, Let, Learn, Love. Nothing changed visually.

### 4. The brand line failed AA, and the automated check could not see it
**Accessibility specialist. Measured, then confirmed at two viewports.**

`--faint` is annotated in [`globals.css`](../app/globals.css) as 5.34:1 on
`--bg`, and it is. But the eyebrow does not sit on `--bg` — it sits on the aura,
whose first radial layer peaks at `50% 34%`, which is where the eyebrow is.
Sampled against the actual composited pixels: **3.11:1** at 12px/600, against 4.5
required.

The finding the specialist cared about more was the second-order one. The README
says the flow is scanned with axe-core, and axe reports zero violations on this
page — because it returns twelve `color-contrast` nodes as **incomplete**, not as
failures, whenever it cannot resolve a background. A gradient is exactly that
case. The scan is not wrong; it is silent, and silence had been read as a pass.

**Done:** the aura's first layer drops from 26% to 18% glow — the warmth people
actually read comes from `.halo::before`, right behind the arcs, which is
unchanged — and the eyebrow lifts from `--faint` to `--muted`. Re-measured
against composited pixels: **5.18:1** at 390×844 and **5.38:1** at 1440×900. The
other five text elements pass at both viewports, the closest at 4.74:1. The
README's accessibility note now says gradients are measured by sampling, because
axe will not do it.

### 5. The tagline was the next screen's opening line
**Plain-language specialist and three personas.**

Home said: *"A few quiet minutes with any feeling you'd like to understand — from
right now, or a moment you still carry."* The first screen of the practice says:
*"Bring to mind a feeling you'd like to understand — from now, or a moment you
still carry."* The home page's only paragraph of prose was the Look step's cue,
one tap early.

> "It reads well and it costs a screen. Say the thing only the front door can
> say." — plain-language specialist

What only the front door can say, per the personas: what the shape of this is
before you commit to it. The parent — who in the book panel counted the Love step
and found eight minutes where the text claimed five — asked the same question
here and got no answer at all.

**Done, in two passes.** The first only removed the duplication — *"Four quiet
steps through any feeling you'd like to understand"* — which fixed the collision
and left the deeper problem the critic had named: every noun on the page was a
placeholder. *A feeling. Any feeling. One kind step.* Nothing a person could
recognize themselves in, and the reader this page is for at 11pm does not think
in the phrase *a feeling I'd like to understand*.

The line now reads:

> Four quiet steps for a feeling you can't put down — one from an hour ago, or
> one you've carried for years.

*Can't put down* is a felt state rather than a category, and the two time frames
are the permission clause made concrete: you do not have to be in crisis, and an
old thing counts. The retired teacher, widowed two years, is inside that sentence
rather than left to infer she is welcome — which does nothing for what
[`book-review.md`](./book-review.md) §5 calls the grief hole, that being a hole in
the argument, but does let her through the door. "Four quiet steps" survives both
passes, so finding 3's list still reads as an expansion of the sentence above it
rather than as decoration.

Measured before shipping: three candidate lines, each rendered in place, all
three exactly three lines and identical in height to the one they replaced at
every viewport — the 34ch cap and `text-wrap: pretty` absorb 18 to 22 words the
same way. So this was an editorial choice with no layout cost, which is worth
knowing the next time this line is argued about.

Two costs, taken knowingly. The line narrows toward stuck, heavy feelings, and so
reads past the calm nightly-review user — `plan.md`'s fourth gap, one shape for
every occasion, which a tagline cannot fix anyway. And the duration question is
still **not** answered — see *Reopened*, below.

### 6. Smaller findings taken as-is

- **The step list was a second copy of `ARCS`** (engineer persona).
  [`markGeometry.ts`](../components/markGeometry.ts) exists, in its own comment,
  "so the two can't drift apart" — and `page.tsx` re-declared all four words and
  all four hexes, in the same file that renders `<Mark>`. Now imported.
- **The footer wraps to two rows on every phone** and the row gap was the column
  gap, 22px, so three links cost 110px of height. Tightened here, then rebuilt —
  see *After the round*, below.
- **`<i>` as a swatch** is presentational markup doing decoration; it is now
  explicitly `aria-hidden`, which is the honest version of what it was.
- **1440×900 scrolled by five pixels** — the specific annoyance of a page that
  almost fits. Fixed by the same clamps as finding 2.

---

## Reopened, not settled

Four decisions the panel destabilized. Each is recorded rather than flipped,
because each has a real cost on both sides.

**How long a turn takes.** The essays say five minutes; the book panel's parent
counted eight and was right. Until that number is honest, the home page names
none — which leaves the 11pm reader, the one who most needs to know the cost
before tapping, to find out by doing. Two of the panel's reviewers wanted a
number on the page anyway, on the grounds that an approximate honest number beats
none. Settle it by timing week 1's twelve people, then put the real number here.

**"Not a substitute for care."** Four reviewers noted that the safety link is
worded as a disclaimer — it protects the project — and that a person who needs it
is not scanning for the phrase *substitute for care*. The therapist and the
student both wanted **988** on the home page itself, making the crisis route
literally one tap. Against: this page is deliberately quiet, and a crisis number
on the first screen reframes Peace Muse as crisis care, which it explicitly is
not and is not built to be. The link's *reachability* was the measurable half of
this and is fixed (finding 2). Its wording is a judgment about voice and is left
to the author.

**Whether home should know you've been here.** The page is identical on turn 1
and turn 12, and the check-in — the thing `plan.md` needs a denominator for —
lives one tap inside. Three reviewers wanted the returning visitor acknowledged
here. Against: the home page's whole job is one invitation, and a second state
buys a second thing to read at the moment attention is thinnest.

**The mark turns forever.** `animation: turn 96s linear 1.6s infinite` never
stops, so a tab left open never lets the compositor idle. Slow drift is the point
of the mark and `prefers-reduced-motion` already halts it; the panel split on
whether an idle timeout is worth the code.

---

## After the round: the footer

Not a panel finding — the author asked, once the above had shipped, whether the
bottom of the page could point harder at `/about` and `/read` without taking
anything from *Begin*. Recorded here because it changes what finding 6 measured.

The panel had already noticed the footer was ragged; what it had not said is
*why*. Three links sat in one row at one weight, but they were two different
kinds of thing: two doorways and a disclaimer. The row order made the disclaimer
look like a third destination, and where the wrap fell was decided by how wide
the labels happened to be that day.

Checked first, because it decides how hard the page may push: every destination
these links reach ends on a Begin button — `/about` has two, `/read` and all four
essays have one each. Nobody sent through that door has to come back here to
start. So pointing at them costs the funnel nothing.

**Done:** the two doorways now sit together in a `<nav>` of their own, in
`--muted`, and the safety note has its own line in `--faint` below them. The
hierarchy is by brightness and never by size — shrinking a route to help to make
room for a hierarchy would be the wrong trade. Labels borrow from the rest of the
site: `/read`'s own ghost button calls `/about` *"How it works, and the
evidence"*, and home was the one place underselling the evidence — which is the
skeptical reader's entry point and the project's most defensible asset.
`/read` became *"Read it first"*, which is what that page is for.

Two things stayed deliberate. There is still no fourth link — the original
comment in `page.tsx` records that a fourth made this read as a nav bar, and that
still holds. And the labels are short on purpose: at *"How it works, and the
evidence"* plus *"Read the practice first"* the row spanned 306 of 390px, running
nearly edge to edge and reading as exactly the nav bar being avoided. At the
shipped pair it spans 264px — 68% of a 390px screen, 18% of a 1440px one — one
row on every viewport down to 320px, and the vertical rhythm was retightened so
all eight still fit with the care link above the fold.

**Not done, and worth saying:** the four step words are also the names of four
essays, with the same swatches `/read` gives them, which makes them the best
unused navigation on the page. They were left as text. They sit directly above
the button, and turning the last thing a person reads before deciding into four
more tap targets is the one change here that could genuinely take from *Begin*.
That is a call for the author, not for a measurement.

---

## What the panel could not tell us

Nobody on this panel arrived at this page in distress. Every finding about the
first five seconds is an inference drawn from a calm, deliberate read of a screen
the reader was told to review — which is the one condition under which this page
will never actually be used.

So the measured findings here are strong and the felt ones are provisional. The
measurements — fold, contrast, accessibility tree — are facts about the page and
stay true whoever opens it. Everything about what the page *says* is a guess
until [`plan.md`](./plan.md)'s week 1: twelve people, their own phones, watched
opening this cold. Re-run this panel after that, when the personas can be
replaced by the transcripts.
