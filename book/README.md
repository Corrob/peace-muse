# *Look, Let, Learn, Love* — the manuscript

**What this is:** the book the practice is made of. [`../docs/book.md`](../docs/book.md)
is the plan — the title, the reader, the voice, the outline, the word targets.
This directory is the prose.

**License: CC BY-NC-SA 4.0.** See [`LICENSE`](./LICENSE). This is *not* the
repo's MIT license, which covers the code and the practice text in `lib/`.
Two licenses, two bodies of work, labelled so nobody has to guess which terms
they are printing under.

**Status:** drafting. Nothing here is finished, and — see below — nothing here
is printable until `CLAIMS.md` is clear of `metadata-only` rows.

---

## Reading order

Concatenate in this order to get the manuscript:

1. `front-matter/1-before-you-start.md`
2. `front-matter/2-when-not-to-do-this.md`
3. `front-matter/3-the-practice-on-one-page.md`
4. `front-matter/4-how-to-read-this.md`
5. `chapters/01` … `chapters/07` (Parts I–II)
6. `interstitials/1-thread-b.md` — between Parts II and III
7. `chapters/08` … `chapters/16` (Parts III–IV)
8. `interstitials/2-thread-c.md` — between Parts IV and V
9. `chapters/17` … `chapters/20` (Part V)
10. `back-matter/1` … `back-matter/8`

`node check.mjs` prints this order with word counts against target.

---

## The verification convention, and why it exists

[`../docs/book-research.md`](../docs/book-research.md) says, at its head, that
**not one full text was retrieved** — every figure in it is verified only to the
level of search-index metadata, because this project's egress policy returns 403
for every scholarly domain. Its rule was: no figure enters the manuscript until a
human has confirmed it against the source PDF.

**That rule is amended here, deliberately, and the amendment is the whole reason
this directory exists.** The gate moves from *entering the manuscript* to
*leaving the repo*. Drafting proceeds with unconfirmed figures in place, each
carrying a marker; nothing ships until the markers are gone.

The amendment is only safe because the gate is mechanical rather than
remembered. Forty thousand words of inline `TODO` are invisible by chapter six.

### How to mark a claim

Put the marker immediately after the sentence that makes the claim:

```
Currier and colleagues found no significant benefit at follow-up for the newly
bereaved as a class, and a moderate one for those struggling markedly.
[[VERIFY:currier-2008-subgroups]]
```

The ID must exist in [`CLAIMS.md`](./CLAIMS.md). `check.mjs` fails on an ID that
doesn't.

**Markers are for pending figures only.** A claim that is an *absence* — no study
isolates observation-versus-evaluation, nothing tests the order of the four
steps, no evidence exists on if-then plans and OCD — carries no marker, because
there is no PDF that would resolve it. Those are already at their final
verification state, and what they need is disclosure in the prose, which is a
drafting rule and not a tracking problem. They still get a row in `CLAIMS.md`,
with status `no-study`.

### The four statuses

| Status | Meaning | Blocks shipping |
|---|---|---|
| `verified` | A human has read the source and confirmed the figure. | no |
| `metadata-only` | Figure taken from an abstract or a search snippet. | **yes** |
| `no-study` | The claim is an absence. Nothing to verify; disclosure required. | no |
| `must-not-say` | A formulation the book is forbidden to use, and why. | n/a |

Every row starts `metadata-only` unless it is an absence. That includes rows
sourced from [`../docs/research.md`](../docs/research.md), which — unlike
`book-research.md` — never recorded whether its figures were read at source. The
honest default for a print gate is to assume they were not. Over-including on
the to-verify list is the safe direction; a row moves to `verified` when someone
says "I read the PDF," not when the DOI resolves.

### The checks

```
npm run book:check          # report + hard failures
npm run book:check -- --ship  # additionally fail on any remaining marker
```

Three hard failures:

1. **Orphan marker** — a `[[VERIFY:id]]` whose ID is not in `CLAIMS.md`.
2. **Must-not-say** — a forbidden formulation appearing in the manuscript.
   This is the highest-value check here and the cheapest. The errors this book
   cannot afford are enumerated in `book-research.md` §2 and §6, and most of
   them are a regex.
3. **Ship gate** (`--ship` only) — any `metadata-only` row still marked in the
   prose.

And warnings, which are context-required pairs rather than prohibitions — a
figure that is misleading alone and honest beside its companion. A pooled 8.3%
without the 3.7%-versus-33.2% split is the type case.

`check.mjs` reads only this directory and is not part of `npm test`. The
manuscript has no effect on the app's build or tests
([`../docs/book.md`](../docs/book.md) §9).

---

## Two rules inherited from the plan

1. **`research.md` and `book-research.md` are canon for claims.** Nothing may be
   asserted here that they don't establish. A new claim goes there first, with
   its source and its effect size, then into `CLAIMS.md`, then into prose.
2. **This directory is canon for prose.** `lib/essays.ts` becomes the web-length
   adaptation. Where a chapter and its essay disagree about the practice, the
   essay is the bug.

## Before publication

- Paste the authoritative CC BY-NC-SA 4.0 legalcode into `LICENSE`, from
  <https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode>. The current file
  names the license and its terms but does not reproduce the legal text — see the
  note in it.
- `npm run book:check -- --ship` passes.
- The named clinical reader has seen the front matter and chapters 7, 18, 19, 20
  (`../docs/book.md` §11).
- A copyedit by someone who is not the author (same section).
