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

**Status: prototype.** It works end to end and is being trialled with a handful of
people. Expect the copy and the flow to keep moving.

## How the practice works

| Step | What happens |
|---|---|
| **Look** | Name the feeling exactly, on a two-ring wheel — family on the outer ring, shade on the inner. Then, optionally, one plain line about what happened. |
| **Let** | Let the feeling be here for a few breaths. No fixing yet. |
| **Learn** | Step back from it *first*, then ask why — and hear the need underneath, on a needs wheel built the same way. |
| **Love** | Warmth toward yourself first, then one small step that honours the need. |
| **Close** | The step becomes an if-then plan, read back once, and the session ends on the warmest screen with nothing asked of you. |

The shape is deliberate and evidence-informed rather than invented: affect
labeling, self-distanced reflection, self-compassion, and implementation
intentions, with the ordering chosen so the session *ends* on its warmest moment.
The full reasoning, with citations and honest effect sizes, is in
[`docs/research.md`](docs/research.md) and summarised on the in-app
[`/about`](app/about/page.tsx) page — both written to be checkable rather than
persuasive. Effects in this literature are small; the app claims no more than
that.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- No backend, no database, no external calls — all content is static in `lib/content.ts`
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
```

## Structure

```
app/
  page.tsx              Home — luminous, few words, one "Begin"
  practice/page.tsx     The Look · Let · Learn · Love flow
  about/page.tsx        How it works, the evidence, and the safety page
  globals.css           Design tokens (light/dark home + immersive dark practice)
  icon.svg              Favicon
components/
  Practice.tsx          The flow state machine and every step's UI
  Wheel.tsx             The two-ring wheel: tap, drag-to-swing, or arrow keys
  BreathEmber.tsx       The breathing beat used in Let and Savor
  Mark.tsx              The four-arc mark — one arc per step
  SessionLog.tsx        Local trial log + copy-to-clipboard export
lib/
  content.ts            Feelings, needs, actions, and copy — all the "intelligence"
  storage.ts            localStorage (last turn, trial log) + plan/calendar helpers
docs/
  research.md           Why the flow is shaped this way, with citations
  music.md              Design spec for adding music — researched, not yet built
```

## Privacy

Everything happens in the browser. There is no server, no account, and no
analytics.

Two things are kept in `localStorage`: your most recent turn, so the practice can
ask next time whether your plan happened; and — for the current trial — a short
log of finished turns holding *which* feeling and need you picked, how long it
took, and the closing weather read. **No words you write are in either one**, and
neither leaves the device unless you press "Copy my session log" on the About
page and send it yourself. Clearing browser data removes both.

If remote collection is ever added, it will be opt-in, will never include written
text, and the wording above will change before the behaviour does.

## Accessibility

Keyboard-operable end to end (the wheel is a single tab stop with arrow-key
navigation), `prefers-reduced-motion` respected throughout, colour contrast
checked against WCAG 2.1 AA, and the whole flow scanned with axe-core.
Regressions here are bugs — please report them.

## Contributing

Issues and pull requests are welcome, particularly on accessibility, copy that
reads as preachy or presumptuous, and the feelings/needs vocabulary in
`lib/content.ts`.

Two things to know before proposing changes to the flow: the order of the steps
and the shape of the ending are load-bearing, and the safety routes (988, the
"when to reach for more" page) must stay reachable from every screen.

## Licence

MIT — see [LICENSE](./LICENSE). That covers the practice text and the feelings
and needs vocabulary as well as the code, so you're free to fork, adapt, and
ship your own version.

The practice grew out of [*The Dance of Love and Light*](https://a.co/d/0909tTeI)
by Cory Harasha; attribution is appreciated but not required.
