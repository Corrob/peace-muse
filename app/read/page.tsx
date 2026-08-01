import Link from "next/link";
import type { Metadata } from "next";
import Mark from "@/components/Mark";
import Prose from "@/components/Prose";
import { ESSAYS, READING_INTRO, READING_ORDER } from "@/lib/essays";
import { serializeJsonLd } from "@/lib/jsonLd";
import styles from "./read.module.css";

const TITLE = "Look, Let, Learn, Love: a four-step practice for hard feelings";
const DESCRIPTION =
  "One essay per step: name the feeling, let it be here, ask why without spiraling, then take one kind step. Includes how to run it on paper.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/read" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "/read",
    // Declaring `openGraph` here drops the inherited root share card, so the
    // brand card is named explicitly. The essays have their own, per step.
    images: ["/opengraph-image"],
  },
};

export default function ReadIndex() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "The Peace Muse practice: Look · Let · Learn · Love",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: ESSAYS.map((e, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: e.titleTag ?? e.title,
      url: `https://peacemuse.org/read/${e.slug}`,
    })),
  };

  return (
    <main className={styles.page}>
      <div className={styles.topbar}>
        <Link href="/" className={styles.back}>
          <Mark size={22} decorative /> Peace Muse
        </Link>
        <Link
          href="/about#care"
          className={styles.support}
          target="_blank"
          rel="noopener"
        >
          Support
        </Link>
      </div>

      <p className={styles.eyebrow}>Reading</p>
      <h1 className={styles.h1}>
        The practice, at <em>reading</em> length.
      </h1>
      <p className={styles.lede}>
        Four steps, one essay each — for understanding the thing rather than
        tapping through it, and for running it with nothing but a page and a pen.
      </p>

      <hr className={styles.rule} />

      <div className={styles.body}>
        <Prose blocks={READING_INTRO} />
      </div>

      <ul className={styles.cards}>
        {ESSAYS.map((e) => (
          <li key={e.slug}>
            <Link href={`/read/${e.slug}`} className={styles.card}>
              <h2>
                <i style={{ background: e.color }} aria-hidden="true" />
                {e.word}
              </h2>
              <p>{e.gist}</p>
              <span className={styles.cardmeta}>{e.minutes} min read</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className={styles.body}>
        <Prose blocks={READING_ORDER} />
      </div>

      <div className={styles.cta}>
        <Link href="/practice" className="btn btn-primary">
          Begin a turn
        </Link>
        <Link href="/about" className="btn btn-ghost">
          How it works, and the evidence
        </Link>
      </div>

      <aside className={styles.care}>
        <p>
          These pages describe a self-guided reflection practice for everyday
          feelings. It is <strong>not therapy, diagnosis, or a substitute for
          professional care</strong>, and it isn&rsquo;t built for crisis. If a
          feeling is bigger than a hard moment — or if you are thinking about
          harming yourself — please reach out to someone now. In the US, call or
          text <a href="tel:988">988</a>; elsewhere,{" "}
          <a href="https://findahelpline.com" target="_blank" rel="noopener noreferrer">
            findahelpline.com
          </a>
          . <Link href="/about#care">More on when to reach for more.</Link>
        </p>
      </aside>

      <p className={styles.foot}>
        Peace Muse · from <em>The Dance of Love and Light</em> by Cory Harasha
      </p>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
    </main>
  );
}
