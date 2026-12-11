// Valores fijos (no Math.random) para que servidor y cliente generen lo mismo
const STARS = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37) % 130}%`,
  delay: `${(i * 1.7) % 9}s`,
  duration: `${4 + ((i * 13) % 5)}s`,
}));

export function StarField() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden motion-reduce:hidden"
    >
      {STARS.map((star, i) => (
        <span
          key={i}
          className="shooting-star"
          style={{
            left: star.left,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}
    </div>
  );
}
