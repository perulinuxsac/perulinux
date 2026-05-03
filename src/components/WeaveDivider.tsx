export default function WeaveDivider() {
  const PATTERN = [1,0,1,1,0,1,0,0,1,0,1,1,0,1,1,0,0,1,0,1];
  const COLS = 60;
  const SIZE = 16;
  const W = COLS * SIZE;

  const rects = Array.from({ length: COLS }).map((_, i) => {
    const pat = PATTERN[i % PATTERN.length];
    return (
      <rect
        key={i}
        x={i * SIZE}
        y={0}
        width={SIZE - 1}
        height={SIZE - 1}
        fill={pat === 1 ? "#E8232E" : "#FFFFFF"}
        opacity={pat === 1 ? 0.15 : 0.04}
      />
    );
  });

  return (
    <div className="overflow-hidden">
      <svg width="100%" height={SIZE} viewBox={`0 0 ${W} ${SIZE}`} preserveAspectRatio="xMidYMid slice">
        {rects}
      </svg>
    </div>
  );
}
