import { useState } from "react";

const flakes = Array.from({ length: 96 }, (_, index) => ({
  id: index,
  layer: index < 24 ? "background" : index < 84 ? "midground" : "foreground",
  style: {
    "--x": `${(index * 37 + index * index * 17) % 100}%`,
    "--size": `${index < 24 ? 1.5 + (index % 3) : index < 84 ? 2.5 + (index % 4) : 7 + (index % 5)}px`,
    "--duration": `${index < 24 ? 19 + (index % 9) : index < 84 ? 9 + (index % 8) : 13 + (index % 7)}s`,
    "--delay": `${-((index * 17) % 30)}s`,
    "--drift": `${((index * 13) % 70) - 35}px`,
    "--drift-mid": `${((index * 19) % 50) - 25}px`,
    "--drift-back": `${-(((index * 13) % 70) - 35) * 0.35}px`,
    "--opacity": `${index < 24 ? 0.28 + (index % 4) * 0.08 : index < 84 ? 0.48 + (index % 4) * 0.11 : 0.22 + (index % 3) * 0.1}`,
  } as React.CSSProperties,
}));

export default function ChristmasEffects() {
  const [enabled, setEnabled] = useState(() => {
    try {
      return localStorage.getItem("ef-snowfall") !== "off";
    } catch {
      return true;
    }
  });

  const toggle = () => setEnabled((value) => {
    const next = !value;
    try {
      localStorage.setItem("ef-snowfall", next ? "on" : "off");
    } catch {
      // Snowfall still works for this visit when storage is unavailable.
    }
    return next;
  });

  return (
    <>
      {enabled && (
        <div className="christmas-snow" aria-hidden="true">
          {flakes.map((flake) => <i key={flake.id} className={`snowflake ${flake.layer}${flake.id % 5 === 0 ? " sparkle" : ""}`} style={flake.style} />)}
        </div>
      )}
      <button className="snow-toggle" type="button" onClick={toggle} aria-pressed={enabled}>
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7M8.5 4.1 12 7l3.5-2.9M8.5 19.9 12 17l3.5 2.9M3.4 10.2 7.7 11l-1-4.3M20.6 13.8l-4.3-.8 1 4.3M7.7 13l-4.3.8 1-4.3M16.3 11l4.3-.8-1 4.3" /></svg> Snow {enabled ? "on" : "off"}
      </button>
    </>
  );
}
