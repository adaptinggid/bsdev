const NODES = [
  { x: 84, y: 408, label: "01 Discover" },
  { x: 150, y: 296, label: "02 Learn" },
  { x: 262, y: 340, label: "03 Build" },
  { x: 332, y: 216, label: "04 Contribute" },
  { x: 204, y: 150, label: "05 Connect" },
  { x: 366, y: 84, label: "06 Lead" },
];
const EDGES: Array<[number, number]> = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]];
const CROSS: Array<[number, number]> = [[1, 4], [2, 4], [0, 2]];

/** Decorative abstract graphic of the six-stage journey. Not data; purely visual. */
export function PathwayGraphic() {
  return (
    <svg viewBox="0 0 480 500" role="presentation" aria-hidden="true" className="h-full w-full">
      <defs>
        <pattern id="bsd-dots" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.5" fill="#171717" opacity="0.12" />
        </pattern>
      </defs>
      <rect width="480" height="500" fill="url(#bsd-dots)" />
      <circle cx="366" cy="84" r="150" fill="none" stroke="#171717" strokeOpacity="0.08" />
      <circle cx="366" cy="84" r="96" fill="none" stroke="#171717" strokeOpacity="0.08" />
      {CROSS.map(([a, b]) => (
        <line key={`c${a}${b}`} x1={NODES[a].x} y1={NODES[a].y} x2={NODES[b].x} y2={NODES[b].y} stroke="#171717" strokeOpacity="0.18" strokeDasharray="3 6" />
      ))}
      {EDGES.map(([a, b]) => (
        <line key={`e${a}${b}`} x1={NODES[a].x} y1={NODES[a].y} x2={NODES[b].x} y2={NODES[b].y} stroke="#171717" strokeWidth="1.5" />
      ))}
      {NODES.map((n, i) => {
        const last = i === NODES.length - 1;
        return (
          <g key={n.label}>
            {last && <circle className="bsd-pulse" cx={n.x} cy={n.y} r="10" fill="#F15A24" />}
            <circle cx={n.x} cy={n.y} r={last ? 12 : 9} fill={last ? "#F15A24" : "#F5EFE3"} stroke="#171717" strokeWidth="1.5" />
            <text x={n.x + 18} y={n.y + 4} fontFamily="var(--font-mono), monospace" fontSize="12" fontWeight="600" fill="#171717">
              {n.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
