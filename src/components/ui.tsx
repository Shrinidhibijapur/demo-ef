import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;

/** Uses the gym's own logo from /public/logo.png; falls back to a wordmark until that file exists. */
export function Logo() {
  const [missing, setMissing] = useState(false);
  if (!missing)
    return (
      <span className="logo">
        <img className="logo-img" src="/logo.png" alt="Evolution Fitness" onError={() => setMissing(true)} />
      </span>
    );
  return (
    <span className="logo">
      <svg className="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
        <rect x="1" y="1" width="62" height="62" rx="14" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
        <path d="M20 17h25v6.5H27.5v5.5h14v6.5h-14v5h17.5V47H20z" fill="var(--text)" />
        <path d="M45 41.5l-5 5.5" stroke="var(--accent)" strokeWidth="2" />
      </svg>
      <span className="logo-text">
        Evolution
        <small>Fitness</small>
      </span>
    </span>
  );
}

export const Arrow = ({ size = 16 }: { size?: number }) => (
  <svg className="arrow" width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export const Star = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M10 0l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" />
  </svg>
);

/** Fades and lifts children in when they enter the viewport. */
export function Reveal({
  children,
  delay = 0,
  y = 40,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Splits a heading into masked lines that slide up. */
export function SplitLines({ lines, delay = 0, className }: { lines: React.ReactNode[]; delay?: number; className?: string }) {
  // observe the wrapper: the inner spans start clipped by their masks and would never intersect
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  return (
    <span className={className} ref={ref} style={{ display: "block" }}>
      {lines.map((line, i) => (
        <span className="line-mask" key={i}>
          <motion.span
            initial={{ y: "105%" }}
            animate={inView ? { y: "0%" } : undefined}
            transition={{ duration: 1, ease, delay: delay + i * 0.09 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Counts up to a number once visible; non-numeric prefixes/suffixes are kept. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  const [n, setN] = useState(0);
  const target = match ? parseFloat(match[2]) : 0;

  useEffect(() => {
    if (!inView || !match) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - start) / 1400, 1);
      setN(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!match) return <span ref={ref}>{value}</span>;
  const decimals = match[2].includes(".") ? 1 : 0;
  return (
    <span ref={ref}>
      {match[1]}
      {n.toFixed(decimals).padStart(match[2].length, "0")}
      {match[3]}
    </span>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((k) => (
          <div key={k} style={{ display: "flex" }}>
            {row.map((t, i) => (
              <span className="marquee-item" key={`${k}-${i}`}>
                {t}
                <Star />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function useMediaQuery(q: string) {
  const [match, setMatch] = useState(() => typeof window !== "undefined" && window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setMatch(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, [q]);
  return match;
}

/** Font size that keeps the longest line of a display title inside the gutters. */
export const fitTitle = (lines: string[], max = 68) => {
  const longest = Math.max(...lines.map((l) => l.length));
  return { fontSize: `min(${max}px, calc((100vw - 2 * var(--gutter)) / ${(longest * 0.56).toFixed(2)}))` };
};

export const todayKey =() => (["sun", "mon", "tue", "wed", "thu", "fri", "sat"] as const)[new Date().getDay()];
