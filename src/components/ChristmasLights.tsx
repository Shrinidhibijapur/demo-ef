const bulbs = [
  [2, 11, "red"], [7, 19, "green"], [12, 22, "gold"], [17, 20, "cream"], [22, 13, "red"],
  [27, 11, "green"], [32, 19, "gold"], [37, 22, "cream"], [42, 20, "red"], [47, 13, "green"],
  [52, 11, "gold"], [57, 19, "cream"], [62, 22, "red"], [67, 20, "green"], [72, 13, "gold"],
  [77, 11, "cream"], [82, 19, "red"], [87, 22, "green"], [92, 20, "gold"], [98, 11, "cream"],
] as const;

export default function ChristmasLights({ className = "" }: { className?: string }) {
  return (
    <div className={`christmas-lights ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1200 34" preserveAspectRatio="none">
        <path d="M0 4 Q150 34 300 4 Q450 34 600 4 Q750 34 900 4 Q1050 34 1200 4" />
      </svg>
      {bulbs.map(([left, top, color], i) => (
        <span
          key={left}
          className={`christmas-light ${color}`}
          style={{ left: `${left}%`, top: `${top}px`, animationDelay: `${(Math.floor(i / 3) * 0.4 - 2.8).toFixed(2)}s` }}
        />
      ))}
    </div>
  );
}
