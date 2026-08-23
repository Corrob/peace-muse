# The claim manifest

One row per claim the manuscript makes or will make. Grouped by where the claim
lands, because that is how a drafter uses this file. **The `status` column is
authoritative** — `check.mjs` reads it, and it is the ship gate.

Statuses: `verified` (a human has read the source and confirmed the figure) ·
`metadata-only` (figure from an abstract or search snippet — **blocks shipping**) ·
`no-study` (the claim is an absence; nothing to verify, disclosure required) ·
`must-not-say` (a forbidden formulation, and why).

Every figure starts `metadata-only`, including those inherited from
[`../docs/research.md`](../docs/research.md), which never recorded whether its
sources were read at source. Over-including here is the safe direction. A row
moves to `verified` when someone says *I read the PDF* — not when the DOI
resolves.

**Counts:** `npm run book:check` prints them. What matters is that
`metadata-only` reaches zero before anything is printed.

---

## Front matter

| ID | status | claim | source |
|---|---|---|---|
| `crisis-988` | `verified` | 988 is the US Suicide & Crisis Lifeline, call or text. Resource, not a research claim. | `/about#care` |
| `crisis-findahelpline` | `verified` | findahelpline.com lists helplines by country. **Must appear before 988 for a non-US reader** (`book.md` §11). | `/about#care` |
| `ssi-base-rate` | `metadata-only` | Single-session interventions: pooled pre–post *g* = 0.32, n = 10,508 adolescents (Schleider & Weisz 2017, via Loades & Schleider 2023). | `research.md` §1.9 |
| `stress-working-memory` | `metadata-only` | Acute stress impairs working memory and cognitive flexibility; high anxiety tracks attentional-control deficits. | `book-research.md` |
| `readability-rct` | `metadata-only` | Materials at grades 8–14, n = 2,235: no difference in knowledge, perceived ease, or trust. Constrains how the book claims to be readable. | `book-research.md` |
| `uncertainty-trust` | `metadata-only` | Across 28 studies, communicating uncertainty had no overall effect on trust in the source; 23 of 28 null. | `book.md` §0 |

## Chapter 2 — The second word

| ID | status | claim | source |
|---|---|---|---|
| `kashdan-2015` | `metadata-only` | Under high distress, people higher in emotion differentiation are less likely to reach for binge drinking, aggression, or self-injury; less neural reactivity to rejection; less severe anxiety and depression. **Correlational.** | `research.md` §1.1 |
| `observation-evaluation` | `no-study` | Separating observation from evaluation ("what a camera saw") has **no study isolating it at all**. The emptiest square on the board. Borrowed from NVC; say so. | `book-research.md` §1 |

## Chapter 3 — Why naming doesn't feel like it works

| ID | status | claim | source |
|---|---|---|---|
| `lieberman-2011` | `metadata-only` | Four studies: affect labeling reduced self-reported distress relative to passive viewing, comparably to reappraisal and distraction. | `research.md` §1.1 |
| `lieberman-2011-prediction` | `metadata-only` | In three of those four studies, participants predicted beforehand that labeling would *not* help. The load-bearing detail of the chapter. | `research.md` §1.1 |
| `torre-lieberman-2018` | `metadata-only` | Labeling characterized as *implicit* regulation: produces the effect pattern without feeling like a regulatory process. | `research.md` §1.1 |
| `baikie-wilhelm-2005` | `metadata-only` | Expressive writing: immediate short-term *increase* in distress and *decrease* in positive mood; benefits at later follow-up; health benefits unrelated to how much distress was expressed. | `research.md` §1.2 |
| `pennebaker-beall-1986` | `metadata-only` | Writing about the event *and* the emotion beats writing about the emotion alone. Little support for catharsis as mechanism. | `research.md` §1.2 |

## Chapter 4 — The step where nothing happens

| ID | status | claim | source |
|---|---|---|---|
| `acceptance-framing-2023` | `metadata-only` | Emotion-acceptance instructions and writer engagement improved expressive-writing outcomes — acceptance framing modifies effect rather than being neutral packaging. | `research.md` §1.3 |

## Chapter 7 — When turning inward isn't safe

**The chapter's original premise was wrong.** The honest reframe is in
`book-research.md` §3: the risk markers are arousal and dissociation, not
breath-versus-body.

| ID | status | claim | source |
|---|---|---|---|
| `meditation-adverse-surveys` | `metadata-only` | Two large surveys converge on ~25% reporting unwanted or unpleasant meditation-related effects. **This literature reports prevalence, not effect sizes.** | `book-research.md` §3 |
| `britton-2021` | `metadata-only` | n = 96: 83% reported at least one meditation-related side effect, 6–14% lasting, associated with hyperarousal and dissociation. | `book-research.md` §3 |
| `farias-2020` | `metadata-only` | Pooled 8.3% — but 3.7% in experimental versus 33.2% in observational studies. **The pooled figure is nearly meaningless without the split; never print it alone.** | `book-research.md` §3 |
| `heide-borkovec-1983` | `metadata-only` | Relaxation-induced anxiety: ~14 chronically tense adults, 30.8% and 53.8% reporting increased tension. Closest documented mechanism to the chapter's original claim, and thin by any standard. | `book-research.md` §3 |
| `interoceptive-exposure` | `metadata-only` | Attending to bodily sensation is an established component of CBT for panic — which makes "turning inward is dangerous" close to backwards for that population. | `book-research.md` §3 |
| `breath-trauma-interaction` | `no-study` | **No study isolates breath-focused attention × trauma history.** The two surveys examining practice type point in different directions. | `book-research.md` §3 |
| `eyes-open-grounding` | `no-study` | The eyes-open grounding exercise has **no controlled evidence**. Trauma-sensitive modification is clinical convention; no trial shows modified practice reduces harm. Offer as a peer of the breath, not an exception. | `book-research.md` §3 |
| `dissociation-teaching` | `no-study` | Whether teaching lay readers to notice dissociation helps or harms **has not been studied either way**. Say exactly that. | `book-research.md` §3 |

## Chapters 8–9 — The most dangerous question · From across the room

| ID | status | claim | source |
|---|---|---|---|
| `kross-2005` | `metadata-only` | Two experiments: a "why" focus from a self-distanced perspective enabled reflective processing without reactivating hot affect; mediated by abstract rather than concrete construal; **not moderated** by whether the experience was resolved. Cued recall, in a lab. | `research.md` §1.4 |
| `kross-ayduk-2011` | `metadata-only` | Self-distancing and distraction comparable short-term but diverge over time: less rumination and less distress on revisiting, at one and seven days. | `research.md` §1.4 |

## Chapter 10 — Under the feeling, a need

**The book's thesis chapter and its largest honesty problem.** The disclosure is
the content here; most rows below are absences and cannot be resolved by reading
a PDF.

| ID | status | claim | source |
|---|---|---|---|
| `epinat-duclos-2021` | `metadata-only` | NVC's flagship randomized trial, N = 312 medical students, 2.5 days of training: **+0.95 points on a 20-item empathy scale, and no effect on any of three behavioral empathy tasks.** | `book-research.md` §1 |
| `nvc-review-12-studies` | `metadata-only` | A Korean integrative review found 12 studies, nine quasi-experimental, **none randomized**. | `book-research.md` §1 |
| `juncadella-2013` | `metadata-only` | The most-cited "review" in NVC promotional material is an **unpublished master's thesis**. | `book-research.md` §1 |
| `sdt-three-needs` | `metadata-only` | SDT's three needs are well-evidenced, and SDT defines a need as one whose thwarting demonstrably causes ill-being — a deliberately restricted, falsifiable claim about **three** constructs. Cite only the honest overlap. | `book-research.md` §1 |
| `autonomy-relatedness-couples` | `metadata-only` | Nearest real evidence for the frame: autonomy frustration tracks anger and relatedness frustration tracks hurt, in couple conflict, **correlationally, for two needs**. | `book-research.md` §1 |
| `needs-frame-direct-test` | `no-study` | **No direct test exists** of the claim that a feeling is a message about an unmet need. There is no study, which is why `research.md` has no entry. | `book-research.md` §1 |
| `nvc-meta-analysis` | `no-study` | There is **no meta-analysis of NVC and no component isolation**. | `book-research.md` §1 |
| `need-not-strategy` | `no-study` | **No study tests whether identifying a need improves subsequent action** — and the evidence on converting intention to action favors specifying the strategy. Our argument, not a finding. Label it. | `book-research.md` §1 |

## Chapter 13 — If warmth makes you flinch

| ID | status | claim | source |
|---|---|---|---|
| `kim-2011-shame` | `metadata-only` | 108 studies, 242 effect sizes, N = 22,411: shame–depression *r* = .43, guilt–depression *r* = .28. The split blurs at the maladaptive end. | `book-research.md` §4 |
| `naismith-2019` | `metadata-only` | n = 160: compassion-focused imagery reduced shame about a recalled memory, and worked **better** for those highest in shame. | `book-research.md` §4 |
| `rockliff-2008` | `metadata-only` | The backfire evidence — and it is an explicitly labeled **pilot**. Its N carries the entire backfire claim. **Never cite without the word "pilot."** | `book-research.md` §4 |
| `kirby-2019-fears` | `metadata-only` | Fear of self-compassion: 19 studies, N = 4,723, pooled *r* = .13–.55. | `book-research.md` §4 |
| `gilbert-2011-fears` | `metadata-only` | Fear of self-compassion is a measured construct with validated self-report scales. | `research.md` §1.5 |
| `fear-selfcompassion-causal` | `no-study` | The fear-of-self-compassion base is correlational. **No causal evidence.** A reason to go slowly, not a reason to stop. | `book-research.md` §4 |
| `powers-2005` | `metadata-only` | Socially prescribed perfectionism: **worse** goal progress after forming implementation intentions than after a control exercise, with negative affect aroused. Authors conclude planning **may be contraindicated for self-critical individuals** — precisely this chapter's reader. **Ns and interaction statistics UNVERIFIED.** | `book-research.md` §5 |

## Chapters 12, 14 — Warmth before the plan · Kindness with spine

| ID | status | claim | source |
|---|---|---|---|
| `kirschner-2019` | `metadata-only` | N = 135, two self-compassion exercises against rumination, neutral, and excitement controls. Unique to self-compassion: reduced heart rate, reduced skin conductance, increased HRV. The positive-excitement control matched it on self-report. | `research.md` §1.5 |
| `neff-2023` | `metadata-only` | Self-compassion linked to happiness, positive affect, life satisfaction at moderate-to-large effect sizes; takes a tender and a fierce, agentic form. | `research.md` §1.5 |

## Chapter 15 — One small step, in if-then form

The best-evidenced move in the book, and three of its figures are pending at
once. Watch the marker density here.

| ID | status | claim | source |
|---|---|---|---|
| `gollwitzer-sheeran-2006` | `metadata-only` | Implementation intentions: **d = 0.65** on goal attainment across 94 independent tests, > 8,000 participants; d = 0.77 on preventing derailment. | `research.md` §1.7 |
| `sheeran-2024-642` | `metadata-only` | 642 tests: .27 ≤ d ≤ .66, with larger effects for the contingent if-then format, high motivation, and a plan rehearsed at least once. | `research.md` §1.7 |
| `toli-2016` | `metadata-only` | Clinical and analogue samples: d+ = 0.99, k = 28, N = 1,636. | `book-research.md` §5 |
| `schleider-2025-dismantling` | `metadata-only` | 2³ factorial, N = 889: **only the action-plan component** significantly reduced depressive symptoms (d = −0.18 at 2 weeks, −0.12 at 8 weeks). Psychoeducation null. **Preprint** — say so every time. | `research.md` §1.7 |
| `schleider-credibility` | `metadata-only` | Perceived credibility and expectation of improvement were significantly associated with symptom reduction. | `research.md` §1.7 |
| `ifthen-prohibition-rebound` | `metadata-only` | "If X, then NOT Y" produced ironic rebound, strengthening the targeted habit — strongest when the habit was strong. A copy rule for the app as well as the book. | `book-research.md` §5 |
| `ifthen-disengagement` | `metadata-only` | Against the general-rigidity worry: if-then planners disengaged appropriately from excessively costly behavior rather than persisting blindly. | `book-research.md` §5 |
| `ifthen-ocd-ed` | `no-study` | If-then plans with OCD or restrictive eating disorders: **no study exists.** The concern is clinically reasonable and entirely unevidenced. Attribute it as clinical judgement, not a finding. | `book-research.md` §5 |

## Chapter 16 — How it ends

| ID | status | claim | source |
|---|---|---|---|
| `kahneman-1993-peakend` | `metadata-only` | Retrospective evaluation of an episode is predicted by peak intensity and intensity in the final moments, with duration largely discarded. | `research.md` §1.6 |
| `alaybek-peakend-meta` | `metadata-only` | Meta-analysis of 174 effect sizes puts peak-end at *r* = .581 — **and finds peak-and-end no more predictive than the episode's overall average.** Ending warm is one good lever, not a privileged one. **Corrigendum status to check.** | `book-research.md` §6 |
| `miron-shatz-2009` | `metadata-only` | For extended, multi-episode stretches like a whole day, a duration-weighted average predicted retrospective judgment *better* than peak-end. Three national samples. | `book-research.md` §6 |
| `redelmeier-2003` | `metadata-only` | N = 682 colonoscopy patients: a low-intensity extension at the end produced higher repeat-screening rates, **OR 1.41, p = .038**. A single marginal secondary outcome, **no replication found**, about a medical procedure. | `research.md` §1.6 |
| `microtrial-282-sequence` | `metadata-only` | Cluster-randomized microtrial of four CBT components in 282 adolescents, delivered in four orders: **sequence made no significant difference** at post-test or six months. | `book-research.md` §6 |
| `warm-ending-return` | `no-study` | **No study has tested whether a warmer final step increases return to a self-guided practice.** The memory evidence is strong; the return evidence is one fragile result. | `book-research.md` §6 |
| `step-order` | `no-study` | **No study tests the order of these four steps.** The order is a rationale we can explain, not a result we can cite — and where component order has been tested, it didn't matter. | `book-research.md` §6 |
| `breines-chen-2012` | `metadata-only` | Self-compassion increases motivation to improve — but the study **never manipulated whether compassion came before or after** goal-setting, so it cannot support the ordering claim. | `book-research.md` §6 |

## Chapter 19 — When the need can't be met

Most available moves are ruled out. See the `must-not-say` block below, which is
longer for this chapter than for any other.

| ID | status | claim | source |
|---|---|---|---|
| `grief-resilience-modal` | `metadata-only` | Resilience is the modal trajectory after bereavement; chronic grief runs roughly 9–15%. Two analytic methods give different resilience figures (46% and ~66%) and **must not be blended.** | `book-research.md` §2 |
| `lundorff-2017` | `metadata-only` | Prolonged grief disorder ~9.8% after non-violent loss, 95% CI 6.8–14.0. Criteria contested and arguably over-inclusive. | `book-research.md` §2 |
| `currier-2008` | `metadata-only` | 61 controlled studies: small effect at post-treatment, no significant benefit at follow-up; universal ≈ null, selective d ≈ 0.14, indicated d ≈ 0.53. **The subgroup numbers are UNVERIFIED and they are the load-bearing ones.** | `book-research.md` §2 |
| `grief-counseling-harm` | `metadata-only` | The widely repeated deterioration claim traces to an unpublished 1999 dissertation and does not survive scrutiny. Grief counseling does not harm people. | `book-research.md` §2 |
| `park-2010-meaning` | `metadata-only` | Meaning-making is thinner than its confidence: cross-sectional, reverse causation unexcluded, and the field's own review concludes theory outran evidence. **Label thin.** | `book-research.md` §2 |
| `continuing-bonds` | `metadata-only` | Genuinely unsettled — one longitudinal study found strong bonds after unexpected loss predicted the *worst* adaptation. The book may say the evidence doesn't settle it and decline to prescribe. | `book-research.md` §2 |
| `troy-2013` | `metadata-only` | N = 170: higher reappraisal ability predicted *lower* depression under uncontrollable stress and *higher* depression under controllable stress. Single, cross-sectional, modest N. **Replication status to check.** | `book-research.md` §2 |
| `selfcompassion-bereavement-trial` | `no-study` | A trial reporting d = 0.65 in bereavement surfaced in search and **could not be identified. Treat as nonexistent until located** — do not cite, do not allude to. | `book-research.md` §2 |
| `unmeetable-needs-construct` | `no-study` | "Unmeetable needs" is not an empirical construct. Nothing found. This is the book's own frame meeting its own edge, and the chapter should say so. | `book-research.md` §2 |

## Chapter 20 — What this cannot do

| ID | status | claim | source |
|---|---|---|---|
| `ssi-umbrella-2025` | `metadata-only` | Umbrella review: 24 systematic reviews covering 415 unique trials, 83% reporting positive effects on at least one outcome. | `research.md` §1.9 |
| `lab-paradigm-transfer` | `no-study` | Findings here are largely from lab paradigms with induced or recalled affect. **Transfer to a live 2am spiral is plausible and not established.** | `research.md` §5 |
| `effect-sizes-small` | `verified` | Effect sizes throughout this literature are small. This is a summary of the manifest rather than a claim from a source — it is verified by the table above. | `research.md` §5 |

## Chapter 18 — Turns that involve someone else

| ID | status | claim | source |
|---|---|---|---|
| `disclosure-safety` | `no-study` | "Do not use a disclosure frame with someone you are afraid of" rests on clinical judgement from the panel, not on a study. Attribute it as such — and lead with it anyway. | `book.md` §6 |

---

## `must-not-say`

Formulations the book is forbidden to use. `check.mjs` greps for these and
**fails**. This is the cheapest high-value check in the project: the specific
errors this book cannot afford are mostly a regex.

| ID | forbidden | why |
|---|---|---|
| `mns-grief-stages` | Stages of grief; a schedule or timeline for grief | Not supported. `book-research.md` §2 |
| `mns-meaning-causes-recovery` | That meaning-making causes recovery | Cross-sectional; the field's own review says theory outran evidence |
| `mns-grief-counseling-harms` | That grief counseling harms people | Traces to an unpublished dissertation; does not survive scrutiny |
| `mns-selfcompassion-grief` | That self-compassion reduces grief | Correlational and feasibility data only; the one trial could not be located |
| `mns-holding-letting-go` | That holding on, or letting go, is healthier | The evidence genuinely does not settle it |
| `mns-failed-the-practice` | Anything in which a reader who cannot meet the need has failed the practice | The reason chapter 19 exists |
| `mns-order-is-intervention` | "The order is the intervention" | Retracted from the essays and `/about`; never to return |
| `mns-polyvagal` | Any polyvagal mechanism | Contested, and the book does not need it |
| `mns-blend-resilience` | The 46% and ~66% resilience figures blended or averaged | Two different analytic methods; blending them is a category error |
| `mns-sdt-laundering` | SDT's evidence cited as support for the eight needs families | Credibility laundering — the exact move the book must not make |
| `mns-inward-dangerous` | That breath focus, or turning inward, is dangerous after trauma | The chapter's original premise, and the literature does not support it |
| `mns-blog-grounding-figures` | The wellness-blog figures for grounding exercises | Uncorroborated folklore; searches surfaced nothing else |
| `mns-clinical-claims` | That the practice treats, cures, or resolves any condition | `research.md` §5. The ceiling for the whole book |
