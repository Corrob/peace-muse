import { ARCS, C, DASH, START } from "./markGeometry";

/**
 * The mark, flattened for Satori: no animation, no <title> elements, no CSS
 * modules — the share-card renderer supports none of them. <Mark> stays the
 * component for actual pages.
 */
export default function MarkSvg({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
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
        />
      ))}
    </svg>
  );
}
