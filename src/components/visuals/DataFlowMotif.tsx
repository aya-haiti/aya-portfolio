// Hero signature: scattered data points flowing into structured, aligned nodes
// at the edge of the portrait. Drawn once on load (see .flow-line in globals.css).
const sources: [number, number][] = [
  [18, 40],
  [62, 92],
  [8, 150],
  [48, 196],
  [22, 262],
  [70, 300],
];
const targets = [70, 130, 190, 250]; // y of the structured nodes at x = 236

export function DataFlowMotif() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 250 340"
      className="pointer-events-none absolute right-[calc(100%-6px)] top-[14%] hidden h-auto w-[150px] lg:block xl:w-[175px]"
    >
      {sources.map(([x, y], i) => {
        const ty = targets[Math.min(targets.length - 1, Math.floor((i * targets.length) / sources.length))];
        return (
          <path
            key={i}
            pathLength={1}
            d={`M${x} ${y} C ${x + 90} ${y}, 150 ${ty}, 236 ${ty}`}
            className="flow-line stroke-steel/45"
            strokeWidth="1"
            fill="none"
            style={{ ["--d" as string]: `${300 + i * 120}ms` }}
          />
        );
      })}
      {sources.map(([x, y], i) => (
        <circle
          key={`s${i}`}
          cx={x}
          cy={y}
          r={i % 2 ? 2.4 : 3.2}
          className={`flow-node ${i % 3 === 0 ? "fill-rose/70" : "fill-steel/60"}`}
          style={{ ["--d" as string]: `${150 + i * 90}ms`, transformOrigin: `${x}px ${y}px` }}
        />
      ))}
      {targets.map((y, i) => (
        <g key={`t${y}`} className="flow-node" style={{ ["--d" as string]: `${1500 + i * 120}ms`, transformOrigin: `236px ${y}px` }}>
          <rect x="226" y={y - 6} width="20" height="12" rx="3" className="fill-surface stroke-plum/60" strokeWidth="1" />
          <rect x="230" y={y - 1.5} width={i % 2 ? 8 : 12} height="3" rx="1.5" className="fill-plum/70" />
        </g>
      ))}
    </svg>
  );
}
