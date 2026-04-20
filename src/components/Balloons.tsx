const BALLOON_COLORS = [
  "var(--pastel-pink)",
  "var(--pastel-purple)",
  "var(--pastel-peach)",
  "var(--pastel-mint)",
  "var(--pastel-yellow)",
  "var(--accent-rose)",
  "var(--accent-violet)",
];

interface BalloonProps {
  count?: number;
}

export function Balloons({ count = 14 }: BalloonProps) {
  const balloons = Array.from({ length: count }, (_, i) => {
    const left = (i * 97) % 100;
    const size = 40 + ((i * 13) % 40);
    const duration = 12 + ((i * 7) % 10);
    const delay = (i * 1.3) % 10;
    const drift = ((i % 2 === 0 ? 1 : -1) * (20 + (i * 7) % 60));
    const color = BALLOON_COLORS[i % BALLOON_COLORS.length];
    return { i, left, size, duration, delay, drift, color };
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {balloons.map((b) => (
        <div
          key={b.i}
          className="absolute animate-float-up"
          style={{
            left: `${b.left}%`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
            ["--drift" as string]: `${b.drift}px`,
          }}
        >
          <div className="animate-sway" style={{ animationDelay: `${b.delay}s` }}>
            {/* Balloon */}
            <div
              className="rounded-full shadow-lg"
              style={{
                width: `${b.size}px`,
                height: `${b.size * 1.2}px`,
                background: `radial-gradient(circle at 30% 30%, oklch(1 0 0 / 0.6), ${b.color})`,
                boxShadow: `0 10px 30px ${b.color}66`,
              }}
            />
            {/* Tie */}
            <div
              className="mx-auto"
              style={{
                width: 0,
                height: 0,
                borderLeft: "5px solid transparent",
                borderRight: "5px solid transparent",
                borderTop: `8px solid ${b.color}`,
              }}
            />
            {/* String */}
            <div
              className="mx-auto bg-foreground/30"
              style={{ width: "1px", height: `${b.size}px` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
