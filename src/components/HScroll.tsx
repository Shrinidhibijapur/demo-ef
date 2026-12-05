import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { useMediaQuery } from "./ui";

type Controls = { active: number; goTo: (i: number) => void };

/**
 * Pins a row of cards and moves it sideways as the page scrolls down.
 * Below 900px it falls back to a native swipeable row with snap points.
 */
export default function HScroll({
  head,
  children,
  id,
}: {
  head?: (c: Controls) => React.ReactNode;
  children: React.ReactNode;
  id?: string;
}) {
  const pinned = useMediaQuery("(min-width: 900px) and (min-height: 620px)");
  const outer = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setDist(Math.max(0, el.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const raw = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const x = useSpring(raw, { stiffness: 160, damping: 32, mass: 0.35 });

  const items = () => Array.from(track.current?.children ?? []) as HTMLElement[];
  const pad = () => parseFloat(getComputedStyle(track.current!).paddingLeft) || 0;

  const nearest = (offset: number) => {
    let best = 0;
    let bestD = Infinity;
    items().forEach((el, i) => {
      const d = Math.abs(el.offsetLeft - pad() - offset);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    return best;
  };

  useMotionValueEvent(raw, "change", (v) => {
    if (pinned) setActive(nearest(-v + window.innerWidth * 0.25));
  });

  const onNativeScroll = () => {
    if (!pinned && viewport.current) setActive(nearest(viewport.current.scrollLeft + 40));
  };

  const goTo = useCallback(
    (i: number) => {
      const el = items()[i];
      if (!el || !outer.current) return;
      const offset = Math.min(el.offsetLeft - pad(), dist);
      if (pinned) {
        const top = outer.current.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top + offset + 2, behavior: "smooth" });
      } else {
        viewport.current?.scrollTo({ left: offset, behavior: "smooth" });
      }
    },
    [dist, pinned],
  );

  return (
    <section
      id={id}
      ref={outer}
      className={`hscroll ${pinned ? "" : "native"}`}
      style={{ height: pinned ? `calc(100svh + ${dist}px)` : undefined }}
    >
      <div className="hscroll-sticky">
        {head?.({ active, goTo })}
        <div className="hscroll-viewport" ref={viewport} onScroll={onNativeScroll}>
          <motion.div className="hscroll-track" ref={track} style={{ x: pinned ? x : 0 }}>
            {children}
          </motion.div>
        </div>
        {pinned && (
          <div className="hscroll-progress">
            <motion.div style={{ scaleX: scrollYProgress }} />
          </div>
        )}
      </div>
    </section>
  );
}
