const bulbs = [
  [2, 3, "red"], [7, 5, "green"], [12, 7, "gold"], [17, 8, "cream"],
  [22, 9, "red"], [27, 10, "green"], [32, 10, "gold"], [37, 11, "cream"],
  [42, 11, "red"], [47, 11, "green"], [52, 11, "gold"], [57, 11, "cream"],
  [62, 11, "red"], [67, 11, "green"], [72, 10, "gold"], [77, 10, "cream"],
  [82, 9, "red"], [87, 8, "green"], [92, 6, "gold"], [98, 3, "cream"],
] as const;

export default function ChristmasLights({ className = "" }: { className?: string }) {
  return (
    <div className={`christmas-lights ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1200 18" preserveAspectRatio="none">
        <path d="M0 3Q600 18 1200 3" />
      </svg>
      {bulbs.map(([left, top, color], i) => (
        <span
          key={left}
          className={`christmas-light ${color}`}
          style={{ left: `${left}%`, top: `${top}px`, animationDelay: `${(i * 0.15 - 3).toFixed(2)}s` }}
        />
      ))}
    </div>
  );
}
