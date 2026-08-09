import Link from "next/link";
import type { Metadata } from "next";
import Mark from "@/components/Mark";
import { ARCS } from "@/components/markGeometry";
import { serializeJsonLd } from "@/lib/jsonLd";
import styles from "./home.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Binds the brand name, and gives the essays' `publisher` something to resolve to.
const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://peacemuse.org/#website",
      url: "https://peacemuse.org/",
      name: "Peace Muse",
      inLanguage: "en",
      publisher: { "@id": "https://peacemuse.org/#org" },
    },
    {
      "@type": "Organization",
      "@id": "https://peacemuse.org/#org",
      name: "Peace Muse",
      url: "https://peacemuse.org/",
      logo: "https://peacemuse.org/icon.svg",
      founder: { "@type": "Person", name: "Cory Harasha" },
    },
  ],
};

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.aura} aria-hidden="true" />

      {/* The two doorways live up here now. At the foot they were three items of
          two different kinds sharing one weight, and the row read as a block of
          grey text rather than as links — position is doing the work a colour
          couldn't. A menu button was the other option and would have been worse:
          two items behind a tap nobody is obliged to make, on a page whose whole
          argument is that there is one thing to do. */}
      <header className={styles.top}>
        <nav className={styles.ways} aria-label="More about Peace Muse">
          <Link href="/about">How it works</Link>
          <Link href="/read">Read it first</Link>
        </nav>
      </header>

      <main className={styles.main}>
        <div className={styles.halo}>
          <Mark size={230} animated decorative className={styles.mark} />
        </div>

        <p className={styles.eyebrow}>Peace Muse</p>
        <h1 className={styles.title}>
          Understand a feeling.<br />
          Take one <em>kind</em> step.
        </h1>
        {/* Names a felt state rather than a category — "a feeling you can't put
            down" is something a person recognizes at 11pm, where "any feeling
            you'd like to understand" asks them to already think in the
            vocabulary. The two time frames are the permission: you do not have
            to be in crisis, and an old thing counts. */}
        <p className={styles.tagline}>
          Four quiet steps for a feeling you can&rsquo;t put down — one from an
          hour ago, or one you&rsquo;ve carried for years.
        </p>

        {/* The four steps, in order — a list rather than a decorative color key,
            because these four words are the only description of the practice on
            the page, and hiding them left a screen reader with none. The swatch
            is the decoration; the word is the content. */}
        <ol className={styles.legend}>
          {ARCS.map((a) => (
            <li key={a.word}>
              <i style={{ background: a.color }} aria-hidden="true" />
              {a.word}
            </li>
          ))}
        </ol>

        <div className={styles.cta}>
          <Link href="/practice" className="btn btn-primary">
            Begin
          </Link>
          {/* Two things are kept in localStorage (see lib/storage.ts), so
              "nothing saved" was false — and a returning visitor is met by name
              on the very next screen. What is true is that nothing leaves. */}
          <p className={styles.cue}>Free &middot; private &middot; nothing leaves your device</p>
        </div>
      </main>

      {/* One line, one job. The route to real help is the last thing on the page
          and stays there — it is the one link that has to be findable by someone
          who is not looking for it. */}
      <footer className={styles.foot}>
        <p className={styles.note}>
          <Link href="/about#care">Not a substitute for care</Link>
        </p>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(SITE_JSON_LD) }}
      />
    </div>
  );
}
