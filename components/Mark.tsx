import { ARCS, C, DASH, START } from "./markGeometry";
import styles from "./Mark.module.css";

/**
 * The Peace Muse mark: four arcs, one per step, in the step colors — a cycle you
 * return to, with the gaps standing in for the pauses between steps.
 *
 * Deliberately has no center dot and no second concentric ring; that absence is what
 * keeps it clear of the bullseye family.
 */

// Geometry lives in ./markGeometry, shared with the share-card version.

interface Props {
  /** Rendered size in px. */
  size?: number;
  /** Draw the arcs in sequence on mount, then rotate slowly. Off for static contexts. */
  animated?: boolean;
  /** Hide from assistive tech — use where the wordmark already sits alongside it. */
  decorative?: boolean;
  className?: string;
}

export default function Mark({
  size = 200,
  animated = false,
  decorative = false,
  className,
}: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Peace Muse"}
      aria-hidden={decorative || undefined}
      className={className}
    >
      <g className={animated ? styles.spin : undefined}>
        {ARCS.map((a, i) => (
          <circle
            key={a.word}
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke={a.color}
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={`${DASH} ${C - DASH}`}
            transform={`rotate(${START + i * 90} 50 50)`}
            className={animated ? styles.arc : undefined}
            style={animated ? { animationDelay: `${i * 0.22}s` } : undefined}
          >
            <title>{a.word}</title>
          </circle>
        ))}
      </g>
    </svg>
  );
}
