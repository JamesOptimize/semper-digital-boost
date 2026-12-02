/** Semper spine mark — vector redraw of the official logo (S-curve + 11 vertebra dots). Inherits color via currentColor. */
const SPINE_PATH =
  "M11 1C6 12 1.5 22 2 34c.5 12 13 18 15.5 30C19 76 12 90 6 99c3-11 8-23 7-34-1-11-8-19-8-31s3-22 6-33z";
const DOTS: [number, number, number][] = [
  [14.6, 3.1, 1.4], [12.7, 11.8, 1.5], [11.5, 21.7, 1.5], [12.1, 30.4, 1.6],
  [14.6, 39.7, 1.8], [17, 47.4, 1.8], [20.2, 56.7, 1.9], [20.8, 66, 1.9],
  [19.5, 78.4, 1.8], [16.4, 87.7, 1.7], [10.2, 98, 1.5],
];
export function SpineLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 100" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d={SPINE_PATH} />
      {DOTS.map(([cx, cy, r]) => <circle key={cy} cx={cx} cy={cy} r={r} />)}
    </svg>
  );
}
