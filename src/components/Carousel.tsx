import { useEffect, useState } from "react";
import { useMediaQuery } from "./ui";

/**
 * Simple slider: shows 3 / 2 / 1 items depending on width, auto-advances,
 * pauses on hover, and has prev/next arrows that appear on hover (desktop).
 */
export default function Carousel({
  children,
  autoplay = 6000,
  gap = 30,
  max = 3,
  className = "",
}: {
  children: React.ReactNode[];
  autoplay?: number;
  gap?: number;
  max?: number;
  className?: string;
}) {
  const lg = useMediaQuery("(min-width: 992px)");
  const md = useMediaQuery("(min-width: 640px)");
  const n = Math.min(max, lg ? 3 : md ? 2 : 1, children.length);
  const last = Math.max(0, children.length - n);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (i > last) setI(last);
  }, [last, i]);

  useEffect(() => {
    if (!autoplay || paused || last === 0) return;
    const t = setInterval(() => setI((v) => (v >= last ? 0 : v + 1)), autoplay);
    return () => clearInterval(t);
  }, [autoplay, paused, last]);

  const go = (d: number) => setI((v) => (v + d > last ? 0 : v + d < 0 ? last : v + d));

  return (
    <div className={`carousel ${className}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="carousel-viewport">
        <div
          className="carousel-track"
          style={{ gap, transform: `translateX(calc(-${i} * (100% + ${gap}px) / ${n}))` }}
        >
          {children.map((c, k) => (
            <div className="carousel-slide" key={k} style={{ flex: `0 0 calc((100% - ${gap * (n - 1)}px) / ${n})` }}>
              {c}
            </div>
          ))}
        </div>
      </div>
      {last > 0 && (
        <>
          <button className="carousel-nav prev" aria-label="Previous" onClick={() => go(-1)}>
            ‹
          </button>
          <button className="carousel-nav next" aria-label="Next" onClick={() => go(1)}>
            ›
          </button>
        </>
      )}
    </div>
  );
}
