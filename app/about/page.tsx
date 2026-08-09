import Link from "next/link";
import type { Metadata } from "next";
import SessionLog from "@/components/SessionLog";
import { ESSAYS } from "@/lib/essays";
import styles from "./about.module.css";

const TITLE = "How Peace Muse works, and the research behind it";
const DESCRIPTION =
  "What the four-step practice is, where it borrows from, what the evidence does and doesn’t support, and when to reach for real care.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "/about",
    // An explicit `openGraph` block drops the inherited root card, so name it.
    images: ["/opengraph-image"],
  },
};

/**
 * Word, color, and slug come from the essays, so a card can't name a step the
 * reading section doesn't have. Only the summary line is local: here it says
 * what the step *is*, while the essay's `gist` promises what the essay reveals.
 */
const SUMMARY: Record<string, string> = {
  look: "Name the feeling exactly, and — if you like — what happened, plainly. Short on purpose.",
  let: "Let it be here for a few breaths. No fixing yet.",
  learn: "Step back from it, then ask what you were needing — and name it.",
  love: "Warmth toward yourself first, then one small step that honors the need.",
};

interface Evidence {
  claim: string;
  size?: string;
  src: React.ReactNode;
}

/** Citation link. Opens the DOI/registry record so any claim below is checkable. */
function Cite({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={styles.cite}>
      {children}
    </a>
  );
}

const EVIDENCE: Evidence[] = [
  {
    claim: "Naming a feeling precisely takes some heat out of it — even though it doesn’t feel like it’s working.",
    src: (
      <>
        <Cite href="https://doi.org/10.1037/a0023503">
          Lieberman, Inagaki, Tabibnia &amp; Crockett (2011)
        </Cite>
        , <em>Emotion</em> 11(3): labeling
        reduced self-reported distress about as well as reappraisal and distraction — but
        participants predicted it wouldn&rsquo;t help. That&rsquo;s why the Look step tells
        you so.
      </>
    ),
  },
  {
    claim: "Asking “why” from a step back is reflection. Asking it from inside the memory is rumination.",
    src: (
      <>
        <Cite href="https://doi.org/10.1111/j.1467-9280.2005.01600.x">
          Kross, Ayduk &amp; Mischel (2005)
        </Cite>
        , <em>Psychological Science</em> 16(9): a self-distanced &ldquo;why&rdquo; let
        people process an anger memory without reigniting it, and the benefit still showed
        up a week later (Kross &amp; Ayduk,{" "}
        <Cite href="https://doi.org/10.1177/0146167208315938">2008</Cite>,{" "}
        <Cite href="https://doi.org/10.1177/0963721411408883">2011</Cite>). The &ldquo;watch it from across the room&rdquo; instruction is doing
        real work.
      </>
    ),
  },
  {
    claim: "Self-compassion actually settles the body, in a way that simply cheering up does not.",
    src: (
      <>
        <Cite href="https://doi.org/10.1177/2167702618812438">Kirschner et al. (2019)</Cite>
        , <em>Clinical Psychological Science</em> 7(3), N=135: brief
        self-compassion exercises lowered heart rate and skin conductance and raised heart
        rate variability — a pattern a positive-excitement control didn&rsquo;t produce.
        Some people find self-directed warmth uncomfortable, so there&rsquo;s a second door
        at that step.
      </>
    ),
  },
  {
    claim: "A plan in “if X, then I will Y” form is far more likely to happen than a resolution.",
    size: "d ≈ 0.65",
    src: (
      <>
        <Cite href="https://doi.org/10.1016/S0065-2601(06)38002-1">
          Gollwitzer &amp; Sheeran (2006)
        </Cite>
        , meta-analysis of 94 tests, &gt;8,000 people. A later meta-analysis of 642 tests (
        <Cite href="https://doi.org/10.1080/10463283.2024.2334563">
          Sheeran, Listrom &amp; Gollwitzer, 2024
        </Cite>
        ) found bigger effects when the plan used the if-then form and was rehearsed at
        least once — which
        is why the last step asks you to read it back.
      </>
    ),
  },
  {
    claim: "In a single-session tool, the action plan is the part that carries the effect.",
    size: "small",
    src: (
      <>
        Schleider et al. (2025), a 2³ factorial dismantling study (N=889): of
        psychoeducation, testimonials, and action planning, only the plan reduced
        depressive symptoms at 2 and 8 weeks (d = −0.18, −0.12).{" "}
        <strong>Preprint, not yet peer-reviewed</strong> — treat it as a direction, not a
        fact. Trial registration:{" "}
        <Cite href="https://clinicaltrials.gov/study/NCT06322849">NCT06322849</Cite>.
      </>
    ),
  },
  {
    claim: "How something ends shapes how it’s remembered — and whether you come back.",
    src: (
      <>
        <Cite href="https://doi.org/10.1016/S0304-3959(03)00003-4">
          Redelmeier, Katz &amp; Kahneman (2003)
        </Cite>
        , randomized trial, N=682: a gentler final
        minute made a genuinely unpleasant procedure be remembered as less painful, and
        patients returned for screening at a higher rate. So this practice ends on the
        warmest step, and asks nothing of you afterward.
      </>
    ),
  },
  {
    claim: "Single sessions do a modest amount of good, reliably.",
    size: "g ≈ 0.32",
    src: (
      <>
        <Cite href="https://doi.org/10.1016/j.jaac.2016.11.007">
          Schleider &amp; Weisz (2017)
        </Cite>
        , meta-analysis, n = 10,508. An umbrella review of 24 systematic reviews covering
        415 trials (
        <Cite href="https://doi.org/10.1146/annurev-clinpsy-081423-025033">
          Schleider et al., 2025
        </Cite>
        , <em>Annual Review of Clinical Psychology</em>) found 83% reported a positive effect
        on at least one outcome. Small effects — real ones.
      </>
    ),
  },
];

export default function About() {
  return (
    <main className={styles.page}>
      <Link href="/" className={styles.back}>
        ← Peace Muse
      </Link>

      <h1 className={styles.h1}>
        A quiet way to understand what you <em>feel</em>.
      </h1>
      <p className={styles.lede}>
        Peace Muse is a short practice — four steps — for any feeling you&rsquo;d like to
        understand better, whether it&rsquo;s here right now or a moment you still carry.
        It&rsquo;s free, it works on any device, and nothing you write ever leaves it.
      </p>

      <div className={styles.cta} style={{ marginTop: 26 }}>
        <Link href="/practice" className="btn btn-primary">
          Begin a turn
        </Link>
      </div>

      <section aria-labelledby="steps-heading">
        <h2 className="sr-only" id="steps-heading">
          The four steps
        </h2>
        <div className={styles.steps}>
          {ESSAYS.map((e) => (
            <Link key={e.slug} href={`/read/${e.slug}`} className={styles.stepcard}>
              <h3>
                <i style={{ background: e.color }} aria-hidden="true" />
                {e.word}
              </h3>
              <p>{SUMMARY[e.slug]}</p>
              <span className={styles.stepmore}>Read more →</span>
            </Link>
          ))}
        </div>

        <p className={styles.readAll}>
          Or read the whole practice at length —{" "}
          <Link href="/read">four essays, one per step</Link>, including how to run
          it on paper.
        </p>
      </section>

      <section className={styles.section} id="lineage">
        <h2>Where it comes from</h2>
        <p>
          The shape borrows openly from practices that work. The four steps echo{" "}
          <a href="https://www.tarabrach.com/rain/" target="_blank" rel="noopener noreferrer">
            RAIN
          </a>{" "}
          (Recognize, Allow, Investigate, Nurture) — with one change: the last step reaches
          <em> outward</em>, into a small act, rather than ending in self-soothing. The
          feeling wheel is{" "}
          <a href="https://en.wikipedia.org/wiki/Robert_Plutchik" target="_blank" rel="noopener noreferrer">
            Plutchik
          </a>
          -inspired; the needs and the &ldquo;when&hellip; I feel&hellip; because I
          need&hellip;&rdquo; sentence come from{" "}
          <a href="https://www.cnvc.org/" target="_blank" rel="noopener noreferrer">
            Nonviolent Communication
          </a>
          . It grew out of the book{" "}
          <a href="https://a.co/d/0909tTeI" target="_blank" rel="noopener noreferrer">
            <em>The Dance of Love and Light</em>
          </a>{" "}
          by Cory Harasha.
        </p>
        <p>
          It leans on well-studied ideas — naming a feeling to soften it, allowing before
          analyzing, self-compassion before problem-solving, and small committed action —
          but it is a self-guided practice, not a clinical treatment.
        </p>
      </section>

      {/* Who wrote this, and what they are not. Disclosed non-expertise plus
          visible sourcing is a trust signal; the undisclosed kind is not. */}
      <section className={styles.section} id="author">
        <h2>Who made this</h2>
        <p>
          Peace Muse is made by Cory Harasha, who wrote{" "}
          <a href="https://a.co/d/0909tTeI" target="_blank" rel="noopener noreferrer">
            <em>The Dance of Love and Light</em>
          </a>
          , the book this practice grew out of.
        </p>
        <p>
          <strong>Not a clinician, and this is not clinical treatment.</strong>{" "}
          What&rsquo;s on offer instead is sourcing: every claim below, and every
          claim in the{" "}
          <Link href="/read">four essays</Link>, links to the study behind it,
          with the effect size stated and the thin evidence marked as thin. If
          something here reads as overstated, that&rsquo;s a bug —{" "}
          <a
            href="https://github.com/Corrob/peace-muse/issues"
            target="_blank"
            rel="noopener noreferrer"
          >
            please say so
          </a>
          .
        </p>
      </section>

      <section className={styles.section} id="evidence">
        <h2>What the research says</h2>
        <p>
          Every design choice below is checkable. Where the evidence is thin or the
          effect is small, it says so — you shouldn&rsquo;t have to take a wellness app at
          its word.
        </p>
        <ul className={styles.evidence}>
          {EVIDENCE.map((e) => (
            <li key={e.claim}>
              <p className={styles.eclaim}>
                {e.claim}
                {e.size && <span className={styles.esize}>{e.size}</span>}
              </p>
              <p className={styles.esrc}>{e.src}</p>
            </li>
          ))}
        </ul>
        {/* Set apart, not buried: the limits get the same care as the claims. */}
        <aside className={styles.caveat}>
          <h3 className={styles.caveatLabel}>Two honest caveats</h3>
          <ol className={styles.caveatList}>
            <li>Effect sizes across this literature are small.</li>
            <li>
              Most of the emotion-regulation work comes from lab studies using recalled or
              induced feelings. Whether it transfers to a hard moment at 2am is plausible,
              not established.
            </li>
          </ol>
          <p className={styles.caveatSum}>
            So this supports &ldquo;a reasonable, evidence-informed structure&rdquo; — and
            nothing stronger than that.
          </p>
        </aside>
        <p className={styles.readAll}>
          Each claim is unpacked at length in the essay for its step —{" "}
          <Link href="/read/look">naming</Link>,{" "}
          <Link href="/read/let">allowing</Link>,{" "}
          <Link href="/read/learn">asking why</Link>, and{" "}
          <Link href="/read/love">warmth and the plan</Link>.
        </p>
      </section>

      <section className={styles.care} id="care">
        <h2>When to reach for more</h2>
        <p>
          Peace Muse is a reflection practice for everyday feelings. It is{" "}
          <strong>not therapy, diagnosis, or a substitute for professional care</strong>,
          and it isn&rsquo;t built for crisis, trauma, or ongoing depression or anxiety.
        </p>
        <p>
          If a feeling is bigger than a hard moment — or if you&rsquo;re thinking about
          harming yourself — please reach out to someone who can help right now.
        </p>
        <p className={styles.num}>
          In the US: call or text <a href="tel:988">988</a> (Suicide &amp; Crisis Lifeline).
        </p>
        <p>
          Outside the US, find a helpline at{" "}
          <a href="https://findahelpline.com" target="_blank" rel="noopener noreferrer">
            findahelpline.com
          </a>
          .
        </p>
      </section>

      <section className={styles.section} id="privacy">
        <h2>Your privacy</h2>
        <p>
          Everything happens on your device. There are no accounts and no servers holding
          your words. The one thing kept is your most recent step — stored only in your
          own browser — so the practice can gently ask, next time, whether you took it.
          Clear your browser data and it&rsquo;s gone.
        </p>
        <p>
          For the trial, this browser also keeps a short private log of each turn you
          finish — which feeling and need you picked, how strong the feeling was when you
          started and again at the end, how long it took, whether you took either of the
          two side doors at the last step, and whether the plan you made
          happened. <strong>None of the words you write are in it</strong>, and it
          stays here unless you choose to copy it and send it to us.
        </p>
        <SessionLog />
      </section>

      <div className={styles.cta}>
        <Link href="/practice" className="btn btn-primary">
          Begin a turn
        </Link>
      </div>

      <p className={styles.foot}>
        Peace Muse · from <em>The Dance of Love and Light</em> by Cory Harasha
      </p>
    </main>
  );
}
