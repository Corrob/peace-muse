// The four-arc mark's geometry, shared by the on-page <Mark> and the flat
// <MarkSvg> used inside share cards — so the two can't drift apart.
//
// r=40 in a 100 viewBox. C = 2πr = 251.327. Each arc is 65° of that (45.378), so
// the dash gap is the remaining 205.949. Round caps then bleed ~6.5° past each
// end, which renders the 25° gaps as a tighter ~12° — that overshoot is why the
// dash is 65 not 80.
export const C = 251.327;
export const DASH = 45.378;

export const ARCS = [
  { word: "Look", color: "#7d6bc0" },
  { word: "Let", color: "#3e9e8e" },
  { word: "Learn", color: "#e0a63c" },
  { word: "Love", color: "#c77fb0" },
];

// Arc 0 starts just past 12 o'clock: SVG circles begin at 3 o'clock, so -90 gets
// us to the top and +12.5 centers the 65° arc inside its 90° quadrant.
export const START = -77.5;
