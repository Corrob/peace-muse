import Link from "next/link";
import Mark from "@/components/Mark";
import styles from "./home.module.css";

const LEGEND = [
  { word: "Look", color: "#7d6bc0" },
  { word: "Let", color: "#3e9e8e" },
  { word: "Learn", color: "#e0a63c" },
  { word: "Love", color: "#c77fb0" },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.aura} aria-hidden="true" />

      <main className={styles.main}>
        <div className={styles.halo}>
          <Mark size={230} animated decorative className={styles.mark} />
        </div>

        <p className={styles.eyebrow}>Peace Muse</p>
        <h1 className={styles.title}>
          Understand a feeling.<br />
          Take one <em>kind</em> step.
        </h1>
        <p className={styles.tagline}>
          A few quiet minutes with any feeling you&rsquo;d like to understand —
          from right now, or a moment you still carry.
        </p>

        <div className={styles.legend} aria-hidden="true">
          {LEGEND.map((l) => (
            <span key={l.word}>
              <i style={{ background: l.color }} />
              {l.word}
            </span>
          ))}
        </div>

        <div className={styles.cta}>
          <Link href="/practice" className="btn btn-primary">
            Begin
          </Link>
          <p className={styles.cue}>Free &middot; private &middot; nothing saved or sent</p>
        </div>
      </main>

      <footer className={styles.foot}>
        <Link href="/about">How it works</Link>
        <Link href="/about#lineage">About</Link>
        <Link href="/about#care">Not a substitute for care</Link>
      </footer>
    </div>
  );
}
