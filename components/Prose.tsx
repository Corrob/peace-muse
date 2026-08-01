import Link from "next/link";
import type { Block } from "@/lib/essays";
import { isInternal, parseInline, slugify } from "@/lib/inline";
import styles from "@/app/read/read.module.css";

/**
 * Renders the essay blocks from `lib/essays.ts`.
 *
 * The prose there is stored as near-plain text so it can be edited (or lifted
 * into a manuscript) without touching JSX; `lib/inline.ts` turns it into
 * tokens, and this file is only concerned with which element each token
 * becomes.
 */

function inline(text: string): React.ReactNode[] {
  return parseInline(text).map((tok, i) => {
    switch (tok.k) {
      case "strong":
        return <strong key={i}>{tok.t}</strong>;
      case "em":
        return <em key={i}>{tok.t}</em>;
      case "link":
        // Cross-references stay in the tab and route client-side. Citations are
        // external and open in a new tab, announced so the jump isn't a surprise.
        return isInternal(tok.href) ? (
          <Link key={i} href={tok.href}>
            {tok.t}
          </Link>
        ) : (
          <a key={i} href={tok.href} target="_blank" rel="noopener noreferrer">
            {tok.t}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        );
      default:
        return tok.t;
    }
  });
}

/** For a single string outside the block list — a lede, a card line. */
export function Inline({ text }: { text: string }) {
  return <>{inline(text)}</>;
}

export default function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.k) {
          case "h2":
            return (
              <h2 key={i} id={slugify(b.t)} className={styles.h2}>
                {b.t}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className={styles.h3}>
                {inline(b.t)}
              </h3>
            );
          case "quote":
            return (
              <blockquote key={i} className={styles.quote}>
                <p>{inline(b.t)}</p>
              </blockquote>
            );
          case "list":
            return (
              <ul key={i} className={styles.list}>
                {b.items.map((it, j) => (
                  <li key={j}>{inline(it)}</li>
                ))}
              </ul>
            );
          case "try":
            return (
              // An h2: the box is a section of the essay in its own right, not
              // a subsection of whatever heading happens to precede it.
              <aside key={i} className={styles.tryBox}>
                <h2>{b.title}</h2>
                <ol>
                  {b.items.map((it, j) => (
                    <li key={j}>{inline(it)}</li>
                  ))}
                </ol>
              </aside>
            );
          // The running example. Set apart so a reader can follow just the
          // story down the four essays, or skip it and lose nothing.
          case "scene":
            return (
              <aside key={i} className={styles.scene}>
                <p>{inline(b.t)}</p>
              </aside>
            );
          default:
            return (
              <p key={i} className={styles.p}>
                {inline(b.t)}
              </p>
            );
        }
      })}
    </>
  );
}
