# Maximizing In-Session Emotional Payoff: Research Findings & Implementation Spec

**For:** Peace Muse (peacemuse.org) — Look / Let / Learn / Love
**Purpose:** Evidence-based revisions to the single-session flow, aimed at increasing *felt* payoff at the end of one session and downstream behavior change.
**Status:** Research synthesis + prioritized recommendations. Handoff document for prototype implementation.
**See also:** [`music.md`](./music.md) — whether and where music belongs in this flow. It builds on §1.4 (rumination), §1.5 (soothing vs. excitement), §1.6 (peak-end) and §1.7 (the action plan), and does not restate them.
**And:** the reader-facing essays in [`lib/essays.ts`](../lib/essays.ts), served at `/read`, which turn the findings below into plain prose for people learning the practice by reading. Nothing may be claimed there that isn't established here.

---

## Corrections

Kept at the top rather than folded silently into the text below, because this document is the thing everything else has to survive, and a correction buried in a revision is how an overstated claim keeps circulating. Sources and detail in [`book-research.md`](./book-research.md), which extends this document into territory the app never entered.

**"The order is the intervention" is not supported, and has been removed from the essays.** No study has tested the sequence of these four steps. §1.4 establishes that a self-*distanced* why beats an immersed one — that part is real and is about perspective, not about ordering. But the wider claim that each step must precede the next has no test behind it, and the nearest direct evidence points the other way: a cluster-randomized microtrial of four cognitive-behavioral components in 282 adolescents, delivered in four different orders, found sequence made no significant difference at post-test or six months. Sequencing within an episode is described in the emotion-regulation literature as an open question. Treat the order as a design rationale we can explain, not a result we can cite. (`book-research.md` §6.)

**§1.6's peak-end reasoning is sound but was carried further than the evidence goes.** The rule itself has *not* collapsed — a meta-analysis of 174 effect sizes puts it at r = .581. Two caveats belong alongside it. That same analysis found peak-and-end no more predictive than the episode's overall average, which makes ending warm one good lever rather than a privileged one; and for extended, multi-episode stretches, a duration-weighted average predicted retrospective judgment *better* than peak-end. The colonoscopy return finding (OR 1.41, p = .038) remains a single marginal secondary outcome with no replication found, about a medical procedure. Nothing tests whether a warmer final step increases return to a self-guided practice. The design choice stands; the cost of ending warm is still zero. The confidence does not.

**The needs step has no evidence entry here because there is no study.** The feelings-carry-needs frame is Nonviolent Communication: one randomized trial with a small self-report effect and null behavioral results, a dozen small quasi-experiments, no meta-analysis, no component isolation, and no direct test of the claim itself. Self-determination theory cannot be borrowed to cover it — SDT's evidence attaches to three needs defined by demonstrable harm when thwarted, not to an eight-family vocabulary. `NEED_PREMISE` in `content.ts` now states it as a working idea rather than a fact. (`book-research.md` §1.)

**Two findings that changed shipped copy.** Shame is not a shade of hurt — different appraisal antecedents, and it tracks depression far more closely than guilt does — so it now has its own soothing words rather than inheriting the Hurt family's (`book-research.md` §4). And plans written as prohibitions rebound: "if X, then NOT Y" has strengthened the very habit it targeted, most strongly when the habit was already strong, so the custom-step field now nudges toward what the person will do instead (§5).

**Everything in `book-research.md` is search-index-verified only.** The egress policy blocked every scholarly domain, so no full text was retrieved. It is good enough to decide what may be attempted and to retract what was overstated. It is not good enough to print from, and the corrections above should be re-checked against sources before they appear in a book.

---

## 0. Executive summary

Six findings drive the recommendations:

1. **Affect labeling works but does not feel like it works.** The Look step carries real regulatory benefit that users will not perceive or credit. Payoff cannot rest here.
2. **Deepening Look toward expressive writing makes in-session mood *worse*.** Immediate effect of emotional disclosure is elevated distress and reduced positive affect. Keep Look short and structured.
3. **The Learn step's phrasing determines whether it produces insight or rumination.** Self-distanced + "why" framing works; self-immersed + "why" is rumination. This is a copy change with a large expected effect.
4. **Love is the only step with demonstrated in-session felt reward,** including a distinct physiological soothing signature not produced by positive-excitement controls. It should be the longest step, not a coda.
5. **How the session *ends* disproportionately determines both how it is remembered and whether the user returns.** L→L→L→L already ends warm; protect this deliberately.
6. **Of all single-session-intervention components tested, only the action plan moved outcomes at follow-up.** Psychoeducation did not. The session must terminate in a concrete if-then plan.

**Single highest-value change:** rewrite the Learn prompt to self-distanced, "why"-focused, abstract-construal framing. One variable, testable, cheap.

---

## 1. Findings by step

### 1.1 LOOK — mechanism without felt reward

Lieberman, Inagaki, Tabibnia & Crockett (2011) ran four studies on affect labeling and self-reported emotional experience. Labeling reduced self-reported distress relative to passive viewing, and performed comparably to both reappraisal and distraction. **However, in each of the first three studies, participants' own predictions indicated they did not believe labeling would be effective** — unlike reappraisal and distraction, which they expected to work.

Torre & Lieberman (2018) characterize labeling as *implicit* emotion regulation: it produces the effect pattern of explicit regulation strategies while not feeling like a regulatory process as it occurs.

The underlying construct is well supported. Kashdan, Barrett & McKnight (2015): under intense distress, people higher in emotion differentiation are less likely to resort to maladaptive strategies including binge drinking, aggression, and self-injurious behavior, show less neural reactivity to rejection, and experience less severe anxiety and depression.

**Implication:** Look is doing the work and will receive none of the credit. Do not try to make Look the emotionally satisfying step — instead (a) keep it short, and (b) consider explicitly telling the user that naming works even when it doesn't feel like it, since intuition will not supply this.

### 1.2 LOOK — do not let it drift into expressive writing

Baikie & Wilhelm (2005), reviewing the expressive writing literature: the immediate impact is typically a short-term *increase* in distress, negative mood, and physical symptoms, plus a *decrease* in positive mood relative to controls. Benefits appear at longer-term follow-up. Critically, the observed health benefits are **unrelated** to the amount of negative emotion or distress expressed or reported just after writing.

There is also little support for a catharsis mechanism, and writing about emotions alone is less beneficial than writing about both the event and the emotions (Pennebaker & Beall, 1986).

**Implication:** open-ended venting is a direct trade against session payoff and buys nothing measurable. A structured two-wheel selection (emotion → need) is the correct shape. Resist any design pressure toward a long free-text box at the Look stage.

### 1.3 LET — acceptance framing is supported

A 2023 Frontiers in Psychology study found that emotion-acceptance instructions and writer engagement improved expressive writing outcomes — i.e. acceptance framing is not neutral packaging, it modifies effect.

**Implication:** the Let step earns its place. Keep explicit permission-to-feel language rather than moving straight from naming to analysis.

### 1.4 LEARN — the phrasing is load-bearing

Kross, Ayduk & Mischel (2005), two experiments manipulating self-perspective (immersed vs. distanced) and emotional focus (what vs. why) after recall of an anger-eliciting interpersonal event:

- A **"why" focus from a self-distanced perspective** ("distanced-why") enabled cool, reflective processing without reactivating hot negative affect.
- The effect was **mediated by construing the experience in abstract rather than concrete terms**.
- Effectiveness was **not moderated** by whether the experience was resolved or unresolved — so it is not limited to settled memories. (This is still a cued recall task in a lab; see §5 on transfer.)

Kross & Ayduk (2011): self-distancing and distraction are comparably effective in the short term, but diverge over time — compared to distraction, self-distanced reflection produced less rumination and less distress on revisiting the experience up to one week later. Kross & Ayduk (2008) found the same at one and seven days post-recall.

Content analysis of participant writing showed the distanced group spent less text recounting emotionally arousing features and more on reconstruing the experience, which partly explained the reduced distress.

**Implication:** the failure mode of a "why do I feel this way" prompt is rumination, and the difference between reflection and rumination is almost entirely perspective and construal level. This is the single cheapest high-leverage fix available.

### 1.5 LOVE — the payoff engine

Kirschner et al. (2019), *Soothing Your Heart and Feeling Connected* (N=135), compared two brief self-compassion exercises against three controls: rumination (negative), neutral, and excitement (positive).

- Both self-compassion conditions **and** the positive-excitement condition increased state self-compassion and affiliative affect and decreased self-criticism.
- **Unique to the self-compassion conditions:** reduced heart rate, reduced skin conductance, and increased heart rate variability — a pattern associated with effective emotion regulation under adversity.
- Rumination produced the inverse pattern across both self-report and physiology.

Neff (2023, *Annual Review of Psychology*): self-compassion is linked to greater happiness, positive affect, and life satisfaction at moderate-to-large effect sizes, and takes both a tender/soothing form and a "fierce," agentic form oriented toward self-protection and meeting one's needs.

**Implication A:** Love is the only step in the sequence with demonstrated in-session felt reward *plus* a physiological soothing signature that mere positive mood induction does not produce. It should probably receive the most time and design attention in the whole flow. Currently it likely reads as a closing gesture.

**Implication B:** Neff's "fierce self-compassion" is the natural bridge from Love to the action plan — self-compassion aimed at *meeting the identified need*, not only at soothing. This makes step 4 → action feel continuous rather than bolted on.

**Caveat — needs an escape hatch.** Aversive responses to self-compassion are documented; "fear of self-compassion" is a measured construct (Gilbert et al., 2011), and studies report some participants experiencing distress during self-compassion exercises. Highly self-critical users are exactly the population most likely to bounce off a warm prompt. Provide a lower-intensity alternative (e.g. compassion directed at a third party in the same situation, or "what would you say to a friend") rather than a single warmth prompt with no alternate path.

### 1.6 SESSION ENDING — determines memory *and* return rate

Kahneman, Fredrickson, Schreiber & Redelmeier (1993) and Redelmeier & Kahneman (1996): retrospective evaluation of an episode is predicted by **peak intensity** and **intensity in the final moments**, with duration largely discarded ("duration neglect").

The causal test that matters most here — Redelmeier, Katz & Kahneman (2003), randomized trial, N=682 colonoscopy patients: those assigned to a **low-intensity extension at the end** remembered the procedure as less painful **and returned for repeat screening at a significantly higher rate (OR 1.41, p=0.038)**.

**Implication:** a better final 30 seconds causally increased voluntary return to a genuinely unpleasant experience. The L→L→L→L ordering already terminates on the warmest step — this is a real structural asset. Corollaries:

- Never allow a session to terminate on the problem, on an unresolved prompt, or on a form.
- Do not put anything cognitively effortful after Love (no survey, no signup ask, no "rate this session").
- The last screen is the highest-leverage surface in the product.

### 1.7 WHAT ACTUALLY CHANGES ANYTHING — the action plan

Schleider et al. (2025, preprint) dismantled a validated behavioral-activation single-session intervention into three candidate components — psychoeducation, testimonials + saying-is-believing, and action planning — in a 2³ factorial experiment (N=889):

- **Only the ACTION PLAN component significantly reduced depressive symptoms**, at 2-week (d = −0.18) and 8-week (d = −0.12) follow-up.
- Psychoeducation showed no significant effect.
- **Users' perceived credibility of the intervention and their expectations of improvement were significantly associated with symptom reduction.**

*(Note: preprint, not yet peer-reviewed at time of writing. Effect sizes are small. Treat as directional.)*

On plan format — Gollwitzer & Sheeran (2006), meta-analysis of 94 independent tests, >8,000 participants: implementation intentions ("if situation Y, then I will do Z") produced a medium-to-large effect on goal attainment, **d = 0.65**, and d = 0.77 on preventing derailment of goal striving. A later meta-analysis across 642 tests (Sheeran, Listrom & Gollwitzer, 2024) found effects across cognitive, affective, and behavioral outcomes (.27 ≤ d ≤ .66), with **larger effects when plans used the contingent if-then format, when motivation was high, and when the plan was rehearsed at least once.**

**Implication:** the session must end with a specific if-then plan tied to the identified need, rehearsed once — not a general resolution or intention.

**Secondary implication for the theory page:** psychoeducation did not move outcomes; perceived credibility did. This argues for a credibility-oriented evidence page (visible, checkable, aimed partly at referrers) rather than an instructional curriculum inside the flow.

### 1.8 Design elements from the SSI literature worth borrowing

The BEST framework for single-session intervention design (described in PLOS Mental Health, 2026, on trauma-focused SSIs; derived from Schleider and colleagues' work):

- **B — Brain science to normalize concepts.** Brain-science-rooted explanation makes takeaway messages easier to trust.
- **E — Empower the individual into a helper or expert role.** Fostering self-agency and centering lived experience increases buy-in.
- **S — Saying-is-believing activities** to promote internalization of new self-beliefs.
- **T — Testimonials** (peer accounts).

The "empower to helper role" element is directly usable: having the user write brief advice to someone facing the same situation produces felt reward from helping while performing the same cognitive work as self-reflection. It also naturally induces self-distancing.

### 1.9 Base rates for calibration

- Schleider & Weisz (2017) meta-analysis, n = 10,508 adolescents: pooled pre–post effect **g = 0.32** for single-session interventions — modest, but notable given the dose (via Loades & Schleider, 2023).
- Schleider et al. (2025), umbrella review: 24 systematic reviews covering 415 unique trials; **83% reported positive effects** on at least one of anxiety, depression, externalizing problems, eating problems, substance use, or treatment engagement.

Do not expect large effects. Expect small, real ones — and design for the possibility that any given session is the only one.

---

## 2. Recommended session shape

| Step | Current risk | Revised design | Time weight |
|---|---|---|---|
| **Look** | Drifts long; feels unrewarding; may invite venting | Fast, structured, two-wheel selection. No long free-text. Optional one-line note about naming working even when it doesn't feel like it. | Short |
| **Let** | Skipped or treated as transition | Explicit acceptance/permission framing. Brief but real. | Short |
| **Learn** | Risk of rumination via immersed-why | Self-distanced, "why"-focused, abstract construal. See copy below. | Medium |
| **Love** | Reads as closing gesture | Longest step. Soothing target. Alternate path for self-critical users. Bridge to need via "fierce" self-compassion. | **Longest** |
| **Close** | Ends on form/ask/nothing | Rehearsed if-then plan, then a warm final screen. Nothing effortful after. | Short, high-stakes |

---

## 3. Concrete copy changes

### 3.1 Learn — the priority change

Replace immersed, concrete-detail phrasing with distanced, abstract phrasing.

**Avoid (immersed / concrete — produces rumination):**
- "Go back to the moment. What happened? What did you feel?"
- "Relive it. Why did that make you feel this way?"

**Use (distanced / abstract — produces reflection):**
- "Step back for a moment. Picture the situation from a little distance, as though watching from across the room."
- "From there — why might [name] have felt [emotion]?" *(second/third person if the user has given a name; otherwise "why might someone in that situation feel this?")*
- "What was the need underneath it?"

Design notes:
- Keep the perspective shift **explicit and visual** ("from across the room," "a few steps back") — the manipulation in the literature is concrete instruction, not tone.
- Ask **why**, not what. "Why" is only harmful in combination with immersion.
- Push toward **meaning and pattern**, away from replaying details. Prompts that invite recounting sensory or sequential detail move construal back toward concrete and re-engage hot affect.

### 3.2 Love — extend and give it an alternate path

- Lengthen. This is where felt payoff is generated; treat pacing accordingly (consider a slow reveal or breath-paced element rather than an instant screen).
- Target the soothing/affiliative system, not excitement or cheer. Warmth and safety, not motivation.
- Provide a second door for users who bounce off self-directed warmth:
  - Primary: "Can you offer yourself some kindness about this?"
  - Alternate: "If a friend told you exactly this, what would you say to them?" → then optionally: "Would you be willing to say that to yourself?"
- Bridge to action via need-meeting rather than only soothing: "This need matters. What would honoring it look like?"

### 3.3 Close — if-then plan, rehearsed once

Structure the final interactive element as a contingent plan, pre-filled from the session's identified emotion and need:

> **If** [cue: the situation or trigger from this session] happens again,
> **then I will** [specific action serving the identified need].

Requirements:
- If-then format explicitly (contingency, not intention). "I want to be more patient" fails; "If I feel my chest tighten during standup, then I will take one breath before replying" passes.
- **Rehearse once** before ending — display it back and have the user read/confirm it. The meta-analysis specifically finds larger effects for plans rehearsed at least once.
- Offer copy-to-clipboard or a plain-text export. No account required.
- Then the warm final screen. **Nothing after it.**

### 3.4 Final screen

- Warm, quiet, complete. Ends the session on the peak.
- No rating prompt, no signup, no newsletter ask, no "what's next," no streak.
- If a share or return affordance is needed, it must sit *below the fold* or be visually subordinate — never the terminal impression.

---

## 4. Test plan

### Primary A/B (do this first)
**Variable:** Learn prompt phrasing — current vs. distanced-why/abstract.
**Outcome:** end-of-session state affect (single item, pre/post delta), plus a one-item "did this help?"
**Why first:** one variable, no architecture change, largest expected effect per unit of work.

### Secondary tests, in priority order
1. **Love step duration/weight** — short coda vs. extended paced version. Outcome: end-of-session affect, self-reported calm.
2. **If-then plan present vs. absent** — outcome: whether the user reports having acted, at a lightweight 1-week follow-up (email-optional, no account).
3. **Final-screen composition** — warm close alone vs. warm close + subordinate ask. Outcome: return rate. (Peak-end predicts the ask degrades return even when it's small.)
4. **Love alternate path** — does offering the friend-framing door reduce drop-off at step 4?

### Measurement constraints
- Pre/post state affect must be **one item**, not a scale — an instrument at the end of the session violates the peak-end finding.
- Consider collecting the post measure *before* the final warm screen, so the last impression is still the payoff.
- Do not build retention machinery to measure retention.

---

## 5. Cautions

- Effect sizes throughout this literature are **small**. Do not make clinical claims. The evidence supports "this is a reasonable, evidence-informed structure," not "this treats anything."
- The Schleider component-dismantling study is a **preprint**; its finding (action plan only) is the single most load-bearing recommendation here and should be held with corresponding tentativeness.
- Self-compassion is **not universally safe-feeling**. The alternate path in §3.2 is a requirement, not a nicety.
- Anyone in acute distress needs a visible, one-tap route to real human support that does not require completing the flow.
- Findings on emotion regulation are largely from lab paradigms with induced or recalled affect. Transfer to a live 2am spiral is plausible but not established.

---

## 6. References

Baikie, K. A., & Wilhelm, K. (2005). Emotional and physical health benefits of expressive writing. *Advances in Psychiatric Treatment, 11*(5), 338–346.

Fredrickson, B. L., & Kahneman, D. (1993). Duration neglect in retrospective evaluations of affective episodes. *Journal of Personality and Social Psychology, 65*(1), 45–55.

Gilbert, P., McEwan, K., Matos, M., & Rivis, A. (2011). Fears of compassion: Development of three self-report measures. *Psychology and Psychotherapy, 84*(3), 239–255.

Gollwitzer, P. M., & Sheeran, P. (2006). Implementation intentions and goal achievement: A meta-analysis of effects and processes. *Advances in Experimental Social Psychology, 38*, 69–119.

Kahneman, D., Fredrickson, B. L., Schreiber, C. A., & Redelmeier, D. A. (1993). When more pain is preferred to less: Adding a better end. *Psychological Science, 4*(6), 401–405.

Kashdan, T. B., Barrett, L. F., & McKnight, P. E. (2015). Unpacking emotion differentiation. *Current Directions in Psychological Science, 24*(1), 10–16.

Sheeran, P., Listrom, O., & Gollwitzer, P. M. (2024). The when and how of planning: Meta-analysis of the scope and components of implementation intentions in 642 tests. *European Review of Social Psychology, 36*(1), 162–194.

Kirschner, H., Kuyken, W., Wright, K., Roberts, H., Brejcha, C., & Karl, A. (2019). Soothing your heart and feeling connected: A new experimental paradigm to study the benefits of self-compassion. *Clinical Psychological Science, 7*(3), 545–565.

Kross, E., & Ayduk, O. (2008). Facilitating adaptive emotional analysis: Distinguishing distanced-analysis of depressive experiences from immersed-analysis and distraction. *Personality and Social Psychology Bulletin, 34*(7), 924–938.

Kross, E., & Ayduk, O. (2011). Making meaning out of negative experiences by self-distancing. *Current Directions in Psychological Science, 20*(3), 187–191.

Kross, E., Ayduk, O., & Mischel, W. (2005). When asking "why" does not hurt: Distinguishing rumination from reflective processing of negative emotions. *Psychological Science, 16*(9), 709–715.

Lieberman, M. D., Inagaki, T. K., Tabibnia, G., & Crockett, M. J. (2011). Subjective responses to emotional stimuli during labeling, reappraisal, and distraction. *Emotion, 11*(3), 468–480.

Loades, M. E., & Schleider, J. L. (2023). Technology matters: Online, self-help single session interventions could expand current provision. *Child and Adolescent Mental Health, 28*(4), 559–561.

Neff, K. D. (2023). Self-compassion: Theory, method, research, and intervention. *Annual Review of Psychology, 74*, 193–218.

Redelmeier, D. A., & Kahneman, D. (1996). Patients' memories of painful medical treatments. *Pain, 66*(1), 3–8.

Redelmeier, D. A., Katz, J., & Kahneman, D. (2003). Memories of colonoscopy: A randomized trial. *Pain, 104*(1–2), 187–194.

Schleider, J. L., et al. (2025). Identifying the active ingredients of a behavioral activation-based digital single-session intervention. *Preprint*, doi:10.31234/osf.io/4er7m_v1.

Schleider, J. L., Zapata, J. P., Rapoport, A., et al. (2025). Single-session interventions for mental health problems and service engagement: Umbrella review of systematic reviews and meta-analyses. *Annual Review of Clinical Psychology, 21*, 279–303.

Torre, J. B., & Lieberman, M. D. (2018). Putting feelings into words: Affect labeling as implicit emotion regulation. *Emotion Review, 10*(2), 116–124.

*Chasing elusive expressive writing effects: emotion-acceptance instructions and writer engagement improve outcomes.* (2023). *Frontiers in Psychology, 14*, 1192595.

*Leveraging the Single-Session Intervention approach to address psychological distress following a traumatic event.* (2026). *PLOS Mental Health.* (Source for BEST framework description.)
