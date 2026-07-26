import styles from "./Mark.module.css";

/**
 * The Peace Muse mark: four arcs, one per step, in the step colors — a cycle you
 * return to, with the gaps standing in for the pauses between steps.
 *
 * Deliberately has no center dot and no second concentric ring; that absence is what
 * keeps it clear of the bullseye family.
 */

// r=40 in a 100 viewBox. C = 2πr = 251.327. Each arc is 65° of that (45.378), so the
// dash gap is the remaining 205.949. Round caps then bleed ~6.5° past each end, which
// renders the 25° gaps as a tighter ~12° — that overshoot is why the dash is 65 not 80.
const C = 251.327;
const DASH = 45.378;

const ARCS = [
  { word: "Look", color: "#7d6bc0" },
  { word: "Let", color: "#3e9e8e" },
  { word: "Learn", color: "#e0a63c" },
  { word: "Love", color: "#c77fb0" },
];

// Arc 0 starts just past 12 o'clock: SVG circles begin at 3 o'clock, so -90 gets us to
// the top and +12.5 centers the 65° arc inside its 90° quadrant.
const START = -77.5;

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
