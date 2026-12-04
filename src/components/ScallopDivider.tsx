const BUMPS = 14;
const BUMP_W = 10;
const AMP = 3.5;
const WIDTH = BUMPS * BUMP_W;

function buildPath() {
  let d = `M0,${AMP}`;
  for (let i = 0; i < BUMPS; i++) {
    const x0 = i * BUMP_W;
    const xMid = x0 + BUMP_W / 2;
    const x1 = x0 + BUMP_W;
    const y = i % 2 === 0 ? 0 : AMP * 2;
    d += ` Q ${xMid},${y} ${x1},${AMP}`;
  }
  return d;
}

const PATH = buildPath();

export function ScallopDivider({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${AMP * 2}`}
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path d={PATH} fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
    </svg>
  );
}
