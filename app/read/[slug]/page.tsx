import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Mark from "@/components/Mark";
import Prose, { Inline } from "@/components/Prose";
import { ESSAYS, getEssay, REVIEWED, REVIEWED_LABEL } from "@/lib/essays";
import { slugify } from "@/lib/inline";
import { serializeJsonLd } from "@/lib/jsonLd";
import styles from "../read.module.css";

// Four known slugs, no other input accepted — the whole section prerenders.
export const dynamicParams = false;

export function generateStaticParams() {
  return ESSAYS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const essay = getEssay(slug);
  if (!essay) return {};
  // The step word is already on the page; the title tag spends its characters
  // on what someone would actually search for.
  const title = `${essay.titleTag ?? essay.title} — Peace Muse`;
  return {
    title,
    description: essay.description,
    alternates: { canonical: `/read/${essay.slug}` },
    openGraph: {
      title,
      description: essay.description,
      type: "article",
      url: `/read/${essay.slug}`,
    },
  };
}

export default async function EssayPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const essay = getEssay(slug);
  if (!essay) notFound();

  const i = ESSAYS.findIndex((e) => e.slug === essay.slug);
  const prev = ESSAYS[i - 1];
  const next = ESSAYS[i + 1];
  const sections = essay.blocks.filter((b) => b.k === "h2");
  const url = `https://peacemuse.org/read/${essay.slug}`;

  // Article markup, so a search result can show what this page is. Kept in
  // sync with the page by being built from the same data.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: essay.titleTag ?? essay.title,
    description: essay.description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: REVIEWED,
    dateModified: REVIEWED,
    articleSection: essay.word,
    isPartOf: {
      "@type": "CreativeWorkSeries",
      name: "The Peace Muse practice: Look · Let · Learn · Love",
    },
    author: {
      "@type": "Person",
      name: "Cory Harasha",
      url: "https://peacemuse.org/about#author",
    },
    publisher: {
      "@type": "Organization",
      name: "Peace Muse",
      url: "https://peacemuse.org/",
    },
    inLanguage: "en",
    isAccessibleForFree: true,
  };

  return (
    <main className={styles.page}>
      {/* An essay runs several thousand pixels, so the route to real support
          rides along at the top rather than waiting at the bottom. */}
      <div className={styles.topbar}>
        <Link href="/read" className={styles.back}>
          <Mark size={22} decorative /> Peace Muse · reading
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

      <article aria-labelledby="essay-title">
        <p className={styles.eyebrow}>
          <i style={{ background: essay.color }} aria-hidden="true" />
          Step {i + 1} of 4 · {essay.word}
        </p>
        <h1 className={styles.h1} id="essay-title">
          {essay.title}
        </h1>
        <p className={styles.lede}>
          <Inline text={essay.lede} />
        </p>
        <p className={styles.meta}>
          About {essay.minutes} minutes · by{" "}
          <Link href="/about#author">Cory Harasha</Link> · last reviewed{" "}
          {REVIEWED_LABEL} · part of{" "}
          <Link href="/read">the four-step practice</Link>
        </p>

        <nav className={styles.toc} aria-label="In this essay">
          <ul>
            {sections.map((s) => (
              <li key={s.t}>
                {/* Same slugify Prose uses for the heading ids, so the two
                    cannot drift. */}
                <a href={`#${slugify(s.t)}`}>{s.t}</a>
              </li>
            ))}
          </ul>
        </nav>

        <hr className={styles.rule} />

        <div className={styles.body}>
          <Prose blocks={essay.blocks} />
        </div>
      </article>

      <aside className={styles.care}>
        <p>
          Peace Muse is a self-guided reflection practice for everyday feelings.
          It is <strong>not therapy, diagnosis, or a substitute for professional
          care</strong>, and it isn&rsquo;t built for crisis. If a feeling is
          bigger than a hard moment — or if you are thinking about harming
          yourself — please reach out to someone now. In the US, call or text{" "}
          <a href="tel:988">988</a>; elsewhere,{" "}
          <a href="https://findahelpline.com" target="_blank" rel="noopener noreferrer">
            findahelpline.com
          </a>
          . <Link href="/about#care">When to reach for more.</Link>
        </p>
      </aside>

      <div className={styles.cta}>
        <Link href="/practice" className="btn btn-primary">
          Try it — a few quiet minutes
        </Link>
        <p>Free · private · nothing saved or sent</p>
      </div>

      <nav className={styles.next} aria-label="Other steps">
        {prev ? (
          <Link href={`/read/${prev.slug}`} className={styles.nextLink}>
            ← {prev.word}
          </Link>
        ) : (
          <Link href="/read" className={styles.nextLink}>
            ← All four steps
          </Link>
        )}
        {next ? (
          <Link href={`/read/${next.slug}`} className={styles.nextLink}>
            {next.word}: {next.gist.replace(/\.$/, "")} →
          </Link>
        ) : (
          <Link href="/about#evidence" className={styles.nextLink}>
            What the research says →
          </Link>
        )}
      </nav>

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
