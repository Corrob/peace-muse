# Peace Muse

A quiet web practice for understanding a feeling and taking one kind step —
**Look · Let · Learn · Love**.

Free, no accounts, no tracking. Nothing you write ever leaves your device.

Grown from the book [*The Dance of Love and Light*](https://a.co/d/0909tTeI) by
Cory Harasha. Intended home: **peacemuse.org**.

> **This is not therapy.** Peace Muse is a self-guided reflection practice for
> everyday feelings. It is not diagnosis or treatment, and it is not built for
> crisis, trauma, or ongoing depression or anxiety. Every screen keeps a route to
> real help one tap away (in the US, call or text **988**). If you are thinking
> about harming yourself, please reach out to someone who can help right now —
> outside the US, [findahelpline.com](https://findahelpline.com).

**Status: prototype.** It works end to end and is being trialed with a handful of
people. Expect the copy and the flow to keep moving.

## How the practice works

| Step | What happens |
|---|---|
| **Look** | Name the feeling exactly, on a two-ring wheel — family on the outer ring, shade on the inner. Then, optionally, one plain line about what happened. |
| **Let** | Let the feeling be here for a few breaths. No fixing yet. |
| **Learn** | Step back from it *first*, then ask what you were needing — and name it on a needs wheel built the same way. |
| **Love** | Warmth toward yourself first, then one small step that honors the need — or, when the need can't be met, one that's simply kind. |
| **Close** | The step becomes an if-then plan, read back once. One skippable question — how does it feel in your body now? — sits *before* the last screen, so the session still ends on its warmest moment with nothing asked of you. |

The shape is deliberate and evidence-informed rather than invented: affect
labeling, self-distanced reflection, self-compassion, and implementation
intentions, with the ordering chosen so the session *ends* on its warmest moment.
The full reasoning, with citations and honest effect sizes, is in
[`docs/research.md`](docs/research.md) and summarized on the in-app
[`/about`](app/about/page.tsx) page — both written to be checkable rather than
persuasive. Effects in this literature are small; the app claims no more than
that.

## The practice at reading length

Some people want to understand a thing before doing it. `/read` is the long
version — `/read/look`, `/read/let`, `/read/learn`, `/read/love` — each saying
what the step is, what the evidence does and does not support, how it goes
wrong, and how to run it on paper with no app at all. Roughly 5,500 words in
total, and the first draft of what a book on this practice would say —
[`docs/book.md`](docs/book.md) is that book's plan, and says which chapters
these four essays already cover and which have to be written from nothing.

One incident runs through all four essays as `scene` blocks — the same person,
the same week, one step further along each time — so a reader can follow a
single turn from beginning to end without doing one.

The prose lives in [`lib/essays.ts`](lib/essays.ts) as near-plain text rather
than JSX, so it can be edited (or lifted into a manuscript) without touching
markup. `components/Prose.tsx` renders it and understands exactly three pieces
of inline markup: `*emphasis*`, `**strong**`, and `[text](href)` (a href
starting with `/` stays in the tab and routes client-side; anything else opens
in a new tab and says so).

These pages are also the site's only real surface for search — hence
`app/sitemap.ts`, canonical URLs, prerendered share cards
(`app/opengraph-image.tsx` plus one per essay), and `Article` structured data on
each essay. Page `<h1>`s lead with what a reader would search for; `titleTag`
overrides the `<title>` where the two want different words.

Two rules for edits here. Every claim links to a DOI, and every citation is one
that already appears in [`docs/research.md`](docs/research.md) — don't add one
that isn't checkable. And the essays describe the app as it actually behaves:
the intensity read, the deferred writing at high intensity, the skippable
body-check question after the plan. If you change the flow, these change too.

## Where this is going

[`docs/plan.md`](docs/plan.md) is the next month, week by week, with what to
build and how to find out whether it helps interleaved rather than separated —
because the answer to one keeps deciding the other. Get the domain live and watch
twelve people use it; fix what they trip on and make it installable, so there's
an icon on a home screen at 11pm; add a closing 0–10 item that matches the
opening one, so a turn finally produces a number; log whether the plan actually
happened; then give it to the people who hand tools to other people.

The domain is up, a turn now produces a pre/post pair, the plan leaves as a
calendar event or as text, and the check-in's answer is kept. Still open, and
marked as such in the plan: a service worker, so the home-screen icon works
offline, and abandon logging, so the log has a denominator.

[`docs/vision.md`](docs/vision.md) is the longer view, kept deliberately separate:
the mission — *inspire peace through Look, Let, Learn, Love, within reach of
anyone, at whatever depth they want it* — and the shape of the thing at full
size: the free turn for anyone, a
supporter subscription that funds the reach, a book, and a weekly list. Nothing
in it is built or scheduled, and the month above takes precedence over all of it.

It separates the mission from the products that carry it, so that the privacy
promise above is understood as **this website's** commitment rather than a
constraint on every future thing with the name on it — and it names, rather than
hides, the four places where that direction rubs against what has already been
promised here.

The plan names its decision gates in advance, and the things it refuses to do. A
controlled trial isn't in it — that needs a control arm, an IRB, and several
hundred people, and the app's claim rests on the cited literature rather than on
our own data.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- No backend, no database, no external calls — all content is static in `lib/`
  (`content.ts` for the flow, `essays.ts` for the reading pages)
- Bespoke CSS (CSS Modules + design tokens in `app/globals.css`); no UI framework
- Fully static-prerenderable; deploys to Vercel with zero config

## Run locally

Runs on **port 4820** (not 3000) so it won't collide with other projects.

```bash
npm install
npm run dev      # http://localhost:4820
```

Other ports: `npm run dev -- -p 5123`.

```bash
npm run build
npm run start
npm test         # vitest — the markup parser and the essay content
```

The tests cover the two things that can break quietly: `lib/inline.ts`, the
three-rule parser the essays are written in (it has already shipped one bug —
DOIs containing parentheses, truncated mid-URL), and the essay data itself —
that every cross-reference points at a page that exists, that heading anchors
are unique, and that title tags and descriptions stay short enough not to be
truncated in a search result.

## Structure

```
app/
  page.tsx              Home — luminous, few words, one "Begin"
  practice/page.tsx     The Look · Let · Learn · Love flow
  about/page.tsx        How it works, the evidence, and the safety page
  read/page.tsx         Reading index — the four essays, then why this order
  read/[slug]/page.tsx  One essay per step, prerendered from lib/essays.ts
  globals.css           Design tokens (light/dark home + immersive dark practice)
  sitemap.ts, robots.ts Search surface for the reading pages
  opengraph-image.tsx   Share cards, prerendered (one site-wide, one per essay)
  icon.svg              Favicon, retuned for 16px rather than scaled down
  manifest.ts           Installable-app manifest; opens straight into /practice
components/
  Practice.tsx          The flow state machine and every step's UI
  Prose.tsx             Turns essay blocks into elements
  Wheel.tsx             The two-ring wheel: tap, drag-to-swing, or arrow keys
  BreathEmber.tsx       The breathing beat used in Let and Savor
  Mark.tsx              The four-arc mark — one arc per step
  MarkSvg.tsx           The same mark, flattened for share cards
  markGeometry.ts       Arc constants both marks share
  SessionLog.tsx        Local trial log + copy-to-clipboard export
lib/
  content.ts            Feelings, needs, actions, and copy — all the "intelligence"
  essays.ts             The four long-form essays, as near-plain text
  inline.ts             The 3-rule markup parser and heading slugs (tested)
  jsonLd.ts             Script-safe serialization for structured data
  storage.ts            localStorage (last turn, trial log), the plan as .ics/text
assets/
  icon*.svg             Home-screen icon sources — regenerate public/*.png from these
docs/
  research.md           Why the flow is shaped this way, with citations
  music.md              Design spec for adding music — researched, not yet built
  plan.md               The next month: what to build, and how we'll know
  vision.md             The long view: mission, the four layers, and what's refused
  home-review.md        Thirteen reviewers against the home page, and what changed
  book.md               The book the practice is made of — title, voice, outline
  book-review.md        Twelve readers against that plan, and what changed
  book-research.md      Evidence for the chapters the app never needed
```

## Privacy

Everything happens in the browser. There is no server, no account, and no
analytics.

Two things are kept in `localStorage`: your most recent turn, so the practice can
ask next time whether your plan happened; and — for the current trial — a short
log of finished turns. That log holds *which* feeling and need you picked, how
strong the feeling was at the start and again at the end, how long the turn took,
whether your plan named both a moment and a step, whether the turn began from a
check-in, whether you took either of the two side doors at the Love step, and —
once you answer it — whether the plan happened. **No words you
write are in either one**, and neither leaves the device unless you press "Copy
my session log" on the About page and send it yourself. Clearing browser data
removes both.

If remote collection is ever added, it will be opt-in, will never include written
text, and the wording above will change before the behavior does.

## Accessibility

Keyboard-operable end to end (the wheel is a single tab stop with arrow-key
navigation), `prefers-reduced-motion` respected throughout, color contrast
checked against WCAG 2.1 AA, and the whole flow scanned with axe-core.
Regressions here are bugs — please report them.

One caveat worth knowing before you trust the scan: axe reports text over a
gradient as `incomplete` rather than as a failure, because it cannot resolve the
background — so on the home page, where the aura sits behind everything, it
returns zero violations and twelve unanswered questions. Contrast there is
measured by sampling the composited pixels instead. That check found a real AA
failure the scan was silent about; [`docs/home-review.md`](docs/home-review.md)
§4 has the numbers.

## Contributing

Issues and pull requests are welcome, particularly on accessibility, copy that
reads as preachy or presumptuous, and the feelings/needs vocabulary in
`lib/content.ts`.

Two things to know before proposing changes to the flow: the order of the steps
and the shape of the ending are load-bearing, and the safety routes (988, the
"when to reach for more" page) must stay reachable from every screen.

## License

MIT — see [LICENSE](./LICENSE). That covers the practice text and the feelings
and needs vocabulary as well as the code, so you're free to fork, adapt, and
ship your own version.

The practice grew out of [*The Dance of Love and Light*](https://a.co/d/0909tTeI)
by Cory Harasha; attribution is appreciated but not required.
