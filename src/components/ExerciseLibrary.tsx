import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import type { Exercise } from "../data/services";
import { Arrow, ease } from "./ui";

export default function ExerciseLibrary({ exercises }: { exercises: Exercise[] }) {
  const tags = useMemo(() => ["All", ...Array.from(new Set(exercises.map((e) => e.tag)))], [exercises]);
  const [tag, setTag] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const list = exercises.filter((e) => tag === "All" || e.tag === tag);
  const current = open === null ? null : exercises[open];

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % exercises.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + exercises.length) % exercises.length));
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, exercises.length]);

  return (
    <>
      {tags.length > 2 && (
        <div className="ex-filter" role="group" aria-label="Filter movements">
          {tags.map((t) => (
            <button key={t} className={t === tag ? "on" : ""} onClick={() => setTag(t)}>
              {t}
            </button>
          ))}
        </div>
      )}
      <motion.div className="ex-grid" layout>
        <AnimatePresence mode="popLayout">
          {list.map((e) => {
            const i = exercises.indexOf(e);
            return (
              <motion.button
                layout
                key={e.name}
                className="ex-card"
                onClick={() => setOpen(i)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease }}
              >
                <span className="top">
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mono tag">{e.tag}</span>
                </span>
                <h4>{e.name}</h4>
                <p>{e.muscles}</p>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {current && open !== null && (
          <>
            <motion.div
              className="drawer-backdrop"
              onClick={() => setOpen(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              className="drawer"
              role="dialog"
              aria-modal="true"
              aria-label={current.name}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            >
              <button className="drawer-close" onClick={() => setOpen(null)} aria-label="Close">
                ×
              </button>
              <motion.div key={current.name} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease }} style={{ display: "grid", gap: 28 }}>
                <div style={{ display: "grid", gap: 14 }}>
                  <span className="eyebrow">
                    {String(open + 1).padStart(2, "0")} / {current.tag}
                  </span>
                  <h3>{current.name}</h3>
                  <p className="muted">{current.muscles}</p>
                </div>
                <div className="drawer-block">
                  <h4>How to</h4>
                  <ol>
                    {current.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                </div>
                <div className="drawer-block">
                  <h4>Coach cues</h4>
                  <div className="chips">
                    {current.cues.map((c) => (
                      <span className="chip" key={c}>
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="drawer-block">
                  <h4>Scale it</h4>
                  <p className="note" style={{ color: "var(--muted)", fontSize: 15 }}>
                    {current.scale}
                  </p>
                </div>
              </motion.div>
              <div className="drawer-nav">
                <button className="btn" onClick={() => setOpen((open - 1 + exercises.length) % exercises.length)}>
                  <span style={{ transform: "scaleX(-1)", display: "inline-flex" }}>
                    <Arrow />
                  </span>
                  Prev
                </button>
                <button className="btn" onClick={() => setOpen((open + 1) % exercises.length)}>
                  Next <Arrow />
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
