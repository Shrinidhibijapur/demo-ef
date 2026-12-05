const bulbs = [
  [2, 3, "red", -2.1], [7, 5, "green", -0.6], [12, 7, "gold", -3.8], [17, 8, "cream", -1.3],
  [22, 9, "red", -4.4], [27, 10, "green", -2.7], [32, 10, "gold", -0.2], [37, 11, "cream", -3.1],
  [42, 11, "red", -1.8], [47, 11, "green", -4.8], [52, 11, "gold", -1.0], [57, 11, "cream", -3.5],
  [62, 11, "red", -0.4], [67, 11, "green", -2.4], [72, 10, "gold", -4.1], [77, 10, "cream", -1.6],
  [82, 9, "red", -3.3], [87, 8, "green", -0.8], [92, 6, "gold", -2.9], [98, 3, "cream", -4.6],
] as const;

export default function ChristmasLights({ className = "" }: { className?: string }) {
  return (
    <div className={`christmas-lights ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1200 18" preserveAspectRatio="none">
        <path d="M0 3Q600 18 1200 3" />
      </svg>
      {bulbs.map(([left, top, color, delay]) => (
        <span
          key={left}
          className={`christmas-light ${color}`}
          style={{ left: `${left}%`, top: `${top}px`, animationDelay: `${delay}s` }}
        />
      ))}
    </div>
  );
}
