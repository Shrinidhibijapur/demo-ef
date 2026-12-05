import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import PageIntro from "../components/PageIntro";
import { real } from "../data/images";
import { Arrow, ease } from "../components/ui";
import { gallery } from "../data/site";

const cats = ["All", "KS Layout", "Kanakapura", "Classes & Community"] as const;

export default function Gallery() {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const list = gallery.filter((g) => cat === "All" || g.cat === cat);

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % list.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + list.length) % list.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, list.length]);

  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length));

  return (
    <>
      <PageIntro
        crumb="Gallery"
        eyebrow="Gallery"
        lines={["Gallery"]}
        image={real.kslMainFloor}
        lede="Both branches, our programs and the people who train with us."
      />
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="ex-filter" role="group" aria-label="Filter photos">
            {cats.map((c) => (
              <button key={c} className={c === cat ? "on" : ""} onClick={() => setCat(c)}>
                {c}
              </button>
            ))}
          </div>
          <motion.div className="masonry" layout>
            <AnimatePresence mode="popLayout">
              {list.map((g, i) => (
                <motion.button
                  layout
                  key={g.src}
                  className="masonry-item winter-frost"
                  onClick={() => setOpen(i)}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease }}
                  aria-label={`Open photo: ${g.caption}`}
                >
                  <img src={g.src.replace("w=1600", "w=900")} alt={g.caption} loading="lazy" />
                  <span className="mono">{g.caption}</span>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {open !== null && list[open] && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <AnimatePresence mode="wait">
              <motion.figure
                key={list[open].src}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.4, ease }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="lightbox-photo winter-frost"><img src={list[open].src} alt={list[open].caption} /></div>
                <figcaption className="mono">
                  {String(open + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")} — {list[open].caption}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
            <button className="lb-btn prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }}>
              <span style={{ transform: "scaleX(-1)", display: "inline-flex" }}>
                <Arrow size={20} />
              </span>
            </button>
            <button className="lb-btn next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }}>
              <Arrow size={20} />
            </button>
            <button className="drawer-close lb-close" aria-label="Close" onClick={() => setOpen(null)}>
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
