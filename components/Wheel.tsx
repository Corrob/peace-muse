"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styles from "./Wheel.module.css";

export interface WheelItem {
  key: string;
  name: string;
  color: string;
}

interface WheelProps {
  /** Outer ring — exactly 8. */
  items: WheelItem[];
  selected?: string | null;
  /** Second layer: the shades of whatever is selected on the outer ring. */
  inner?: WheelItem[] | null;
  innerSelected?: string | null;
  glow?: string[];
  dimUnselected?: boolean;
  interactive?: boolean;
  hubTop?: string;
  hubBottom?: string;
  onPick?: (key: string) => void;
  onPickInner?: (key: string) => void;
}

const CX = 200;
const CY = 200;

// Outer ring
const RO = 190;
const RI = 118;
// Inner ring — opens in the space the hub gives up
const RO2 = 112;
const RI2 = 50;
// Hub, wide when it's the only thing inside, small once the inner ring opens
const HUB_WIDE = 112;
const HUB_TIGHT = 44;

const GAP = 2.4;
const N = 8;
const SEG = 360 / N;

// Round to fixed precision so server (Node) and client (browser) produce
// byte-identical strings — Math.cos/sin can differ in their last bits across
// engines, which otherwise triggers an SSR hydration mismatch.
const f = (n: number): string => n.toFixed(2);
const r2 = (n: number): number => Math.round(n * 100) / 100;

/**
 * Wedge labels sit on eight different hues — white is unreadable on the
 * yellows. Pick the ink that actually contrasts with the wedge underneath.
 */
function labelInk(hexColor: string): string {
  const n = parseInt(hexColor.slice(1), 16);
  const chan = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  const lum = 0.2126 * chan[0] + 0.7152 * chan[1] + 0.0722 * chan[2];
  return lum > 0.33 ? "#241f34" : "#ffffff";
}

/**
 * Labels sit horizontally, so on the left and right of a ring they run across
 * the band rather than along it — the band's thickness is the real limit, not
 * the wedge's arc. Wrap at a space when we can, shrink when we can't.
 */
function fitLabel(name: string, base: number): { lines: string[]; size: number } {
  if (name.length <= 9) return { lines: [name], size: base };
  const mid = Math.ceil(name.length / 2);
  let split = -1;
  for (let i = 0; i < name.length; i++) {
    if (name[i] === " " && (split < 0 || Math.abs(i - mid) < Math.abs(split - mid))) split = i;
  }
  if (split > 0) {
    return { lines: [name.slice(0, split), name.slice(split + 1)], size: base - 1 };
  }
  // one long word: nothing to wrap, so scale it down instead
  return { lines: [name], size: name.length > 10 ? base - 2 : base - 1 };
}

function polar(r: number, deg: number): [number, number] {
  const a = ((deg - 90) * Math.PI) / 180;
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
}

function annulus(startDeg: number, endDeg: number, ro: number, ri: number, gap: number): string {
  const a0 = startDeg + gap;
  const a1 = endDeg - gap;
  const o0 = polar(ro, a0);
  const o1 = polar(ro, a1);
  const i1 = polar(ri, a1);
  const i0 = polar(ri, a0);
  const large = a1 - a0 > 180 ? 1 : 0;
  return [
    "M", f(o0[0]), f(o0[1]),
    "A", ro, ro, 0, large, 1, f(o1[0]), f(o1[1]),
    "L", f(i1[0]), f(i1[1]),
    "A", ri, ri, 0, large, 0, f(i0[0]), f(i0[1]),
    "Z",
  ].join(" ");
}

type Ring = "outer" | "inner";
interface Spot {
  ring: Ring;
  index: number;
}

export default function Wheel({
  items,
  selected = null,
  inner = null,
  innerSelected = null,
  glow = [],
  dimUnselected = false,
  interactive = true,
  hubTop,
  hubBottom,
  onPick,
  onPickInner,
}: WheelProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const wedgeRefs = useRef(new Map<string, SVGPathElement>());
  const [hover, setHover] = useState<Spot | null>(null);
  const [dragging, setDragging] = useState(false);
  const [active, setActive] = useState<Spot>({ ring: "outer", index: 0 });

  const innerItems = inner ?? [];
  const innerOpen = innerItems.length > 0;
  const selectedIndex = Math.max(0, items.findIndex((i) => i.key === selected));
  // The inner ring starts where the chosen wedge starts, so the two layers
  // visibly belong to each other.
  const innerRotation = selected ? selectedIndex * SEG : 0;
  const innerSeg = innerOpen ? 360 / innerItems.length : 0;

  const outerGeom = useMemo(
    () =>
      Array.from({ length: N }, (_, i) => {
        const start = i * SEG;
        const mid = start + SEG / 2;
        const [lx, ly] = polar((RO + RI) / 2, mid);
        return { path: annulus(start, start + SEG, RO, RI, GAP), lx: r2(lx), ly: r2(ly) };
      }),
    []
  );

  const innerGeom = useMemo(() => {
    if (!innerOpen) return [];
    return innerItems.map((_, i) => {
      const start = i * innerSeg;
      const mid = start + innerSeg / 2;
      const [lx, ly] = polar((RO2 + RI2) / 2, mid);
      return {
        path: annulus(start, start + innerSeg, RO2, RI2, 3),
        lx: r2(lx),
        ly: r2(ly),
      };
    });
  }, [innerOpen, innerItems.length, innerSeg]);

  // When the second layer opens, move the keyboard cursor into it.
  useEffect(() => {
    if (innerOpen) setActive({ ring: "inner", index: 0 });
    else setActive({ ring: "outer", index: selectedIndex });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [innerOpen, selected]);

  const spotKey = (s: Spot) => `${s.ring}:${s.index}`;

  const focusSpot = useCallback((s: Spot) => {
    wedgeRefs.current.get(spotKey(s))?.focus();
  }, []);

  const choose = useCallback(
    (s: Spot) => {
      if (s.ring === "inner") onPickInner?.(innerItems[s.index]?.key);
      else onPick?.(items[s.index]?.key);
    },
    [items, innerItems, onPick, onPickInner]
  );

  /** Which wedge is under this pointer, if any. */
  const spotAt = useCallback(
    (clientX: number, clientY: number): Spot | null => {
      const svg = svgRef.current;
      if (!svg) return null;
      const rect = svg.getBoundingClientRect();
      // viewBox is "-6 -6 412 412"
      const x = ((clientX - rect.left) / rect.width) * 412 - 6;
      const y = ((clientY - rect.top) / rect.height) * 412 - 6;
      const dx = x - CX;
      const dy = y - CY;
      const r = Math.hypot(dx, dy);
      let deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
      if (deg < 0) deg += 360;
      if (r <= RO + 14 && r >= RI - 6) {
        return { ring: "outer", index: Math.min(N - 1, Math.floor(deg / SEG)) };
      }
      if (innerOpen && r <= RO2 + 4 && r >= RI2 - 6) {
        const local = (deg - innerRotation + 720) % 360;
        return {
          ring: "inner",
          index: Math.min(innerItems.length - 1, Math.floor(local / innerSeg)),
        };
      }
      return null;
    },
    [innerOpen, innerRotation, innerSeg, innerItems.length]
  );

  // ---- pointer: press anywhere on a ring and swing round; release to choose.
  function onPointerDown(e: React.PointerEvent<SVGSVGElement>) {
    if (!interactive) return;
    const spot = spotAt(e.clientX, e.clientY);
    if (!spot) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setHover(spot);
    setActive(spot);
  }
  function onPointerMove(e: React.PointerEvent<SVGSVGElement>) {
    if (!interactive || !dragging) return;
    const spot = spotAt(e.clientX, e.clientY);
    // Keep the last wedge while the thumb strays into the hub or off the rim,
    // so a wobble mid-swing doesn't drop the selection.
    if (spot && (spot.ring !== hover?.ring || spot.index !== hover?.index)) {
      setHover(spot);
      setActive(spot);
    }
  }
  function endDrag(e: React.PointerEvent<SVGSVGElement>) {
    if (!interactive || !dragging) return;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    setDragging(false);
    const spot = spotAt(e.clientX, e.clientY) ?? hover;
    setHover(null);
    if (spot) choose(spot);
  }

  // ---- keyboard: one tab stop, arrows walk the ring.
  function onKeyDown(e: React.KeyboardEvent<SVGSVGElement>) {
    if (!interactive) return;
    const count = active.ring === "inner" ? innerItems.length : N;
    let next: Spot | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      next = { ring: active.ring, index: (active.index + 1) % count };
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      next = { ring: active.ring, index: (active.index - 1 + count) % count };
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      choose(active);
      return;
    } else if (e.key === "Escape" && active.ring === "inner") {
      next = { ring: "outer", index: selectedIndex };
    }
    if (!next) return;
    e.preventDefault();
    setActive(next);
    focusSpot(next);
  }

  const hovered =
    hover?.ring === "inner"
      ? innerItems[hover.index]
      : hover?.ring === "outer"
      ? items[hover.index]
      : null;
  const headline = hovered ? hovered.name.toLowerCase() : hubTop;
  const subline = hovered ? "" : hubBottom;

  return (
    <div className={styles.wrap}>
      <svg
        ref={svgRef}
        className={`${styles.svg} ${interactive ? styles.interactive : styles.notInteractive} ${
          dragging ? styles.dragging : ""
        }`}
        viewBox="-6 -6 412 412"
        role="group"
        aria-label={innerOpen ? "shades of the chosen feeling" : "feeling wheel"}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={() => {
          setDragging(false);
          setHover(null);
        }}
        onKeyDown={onKeyDown}
      >
        {items.map((item, i) => {
          const isSel = selected === item.key;
          const isDim = dimUnselected && selected != null && !isSel;
          const isGlow = glow.includes(item.key);
          const isHover = hover?.ring === "outer" && hover.index === i;
          const isActive = active.ring === "outer" && active.index === i;
          const cls = [
            styles.wedge,
            isDim ? styles.dim : "",
            isSel ? styles.sel : "",
            isGlow ? styles.glow : "",
            isHover ? styles.hot : "",
            glow.length > 0 && !isGlow && !isSel ? styles.unlit : "",
          ]
            .filter(Boolean)
            .join(" ");
          return (
            <path
              key={item.key}
              ref={(el) => {
                if (el) wedgeRefs.current.set(`outer:${i}`, el);
              }}
              className={cls}
              d={outerGeom[i].path}
              style={{ fill: item.color }}
              tabIndex={interactive && isActive ? 0 : -1}
              role={interactive ? "button" : undefined}
              aria-label={interactive ? item.name : undefined}
              aria-pressed={interactive ? isSel : undefined}
            />
          );
        })}

        {/* The hub gives up its space when the second layer opens. */}
        <circle
          className={styles.hub}
          cx={CX}
          cy={CY}
          r={innerOpen ? HUB_TIGHT : HUB_WIDE}
        />

        {innerOpen && (
          <g transform={`rotate(${innerRotation} ${CX} ${CY})`}>
            {innerItems.map((item, i) => {
              const isSel = innerSelected === item.key;
              const isHover = hover?.ring === "inner" && hover.index === i;
              const isActive = active.ring === "inner" && active.index === i;
              return (
                <path
                  key={item.key}
                  ref={(el) => {
                    if (el) wedgeRefs.current.set(`inner:${i}`, el);
                  }}
                  className={`${styles.wedge} ${styles.innerWedge} ${isSel ? styles.sel : ""} ${
                    isHover ? styles.hot : ""
                  }`}
                  style={{ fill: item.color, animationDelay: `${i * 0.07}s` }}
                  d={innerGeom[i].path}
                  tabIndex={interactive && isActive ? 0 : -1}
                  role={interactive ? "button" : undefined}
                  aria-label={interactive ? item.name : undefined}
                  aria-pressed={interactive ? isSel : undefined}
                />
              );
            })}
          </g>
        )}

        {items.map((item, i) => {
          const fit = fitLabel(item.name, 11);
          return (
            <text
              key={`l-${item.key}-${i}`}
              className={styles.label}
              x={outerGeom[i].lx}
              y={outerGeom[i].ly}
              fontSize={fit.size}
              fill={labelInk(item.color)}
            >
              {fit.lines.map((ln, li) => (
                <tspan
                  key={li}
                  x={outerGeom[i].lx}
                  dy={li === 0 ? (fit.lines.length > 1 ? -5.5 : 0) : 11.5}
                >
                  {ln}
                </tspan>
              ))}
            </text>
          );
        })}

        {innerOpen &&
          innerItems.map((item, i) => {
            // Counter-rotate the text so shade names stay upright.
            const [lx, ly] = polar(
              (RO2 + RI2) / 2,
              innerRotation + i * innerSeg + innerSeg / 2
            );
            const fit = fitLabel(item.name, 10.5);
            return (
              <text
                key={`il-${item.key}`}
                className={`${styles.label} ${styles.innerLabel}`}
                x={r2(lx)}
                y={r2(ly)}
                fontSize={fit.size}
                fill={labelInk(item.color)}
                style={{ animationDelay: `${i * 0.07 + 0.12}s` }}
              >
                {fit.lines.map((ln, li) => (
                  <tspan
                    key={li}
                    x={r2(lx)}
                    dy={li === 0 ? (fit.lines.length > 1 ? -5 : 0) : 10.5}
                  >
                    {ln}
                  </tspan>
                ))}
              </text>
            );
          })}

        {headline && (
          <text
            key={`ht-${headline}`}
            className={styles.hubTop}
            x={CX}
            y={innerOpen ? CY + 5 : CY - 4}
            fontSize={innerOpen ? 13.5 : 17}
          >
            {headline}
          </text>
        )}
        {subline && (
          <text className={styles.hubBottom} x={CX} y={CY + 20} fontSize={13}>
            {subline}
          </text>
        )}
      </svg>
    </div>
  );
}
