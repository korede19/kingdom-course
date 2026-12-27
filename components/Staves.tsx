/** Five staff lines and a phrase of notes: the artwork for the Custom Songs poster. */
export function Staves({ className }: { className?: string }) {
  const wave = (y: number) => `M-10 ${y} C 90 ${y - 70}, 190 ${y + 70}, 310 ${y - 10} S 420 ${y - 40}, 420 ${y - 30}`;
  const notes = [
    [62, 246, 1],
    [122, 262, 1],
    [186, 300, -1],
    [246, 282, 1],
    [306, 232, 1],
  ] as const;
  return (
    <svg viewBox="0 0 400 420" className={className} aria-hidden="true">
      {[230, 252, 274, 296, 318].map((y) => (
        <path key={y} d={wave(y)} />
      ))}
      {notes.map(([x, y, dir]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <ellipse rx="15" ry="11" transform="rotate(-22)" />
          <path d={dir > 0 ? "M13 -4 V-78" : "M-13 4 V78"} />
        </g>
      ))}
    </svg>
  );
}
