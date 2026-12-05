import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link, useParams } from "react-router-dom";
import BMICalculator, { BMIReferences } from "../components/BMICalculator";
import ExerciseLibrary from "../components/ExerciseLibrary";
import HScroll from "../components/HScroll";
import { Arrow, CountUp, Reveal, SplitLines, fitTitle } from "../components/ui";
import { branches } from "../data/branches";
import { img } from "../data/images";
import { conditioning, getService, muayThaiGrades, services, sparringRules } from "../data/services";
import NotFound from "./NotFound";

function ParallaxImg({ src, tag }: { src: string; tag?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "0%"]);
  return (
    <div className="feature-img winter-frost" ref={ref}>
      <motion.img src={src} alt="" style={{ y }} loading="lazy" />
      {tag && <span className="img-tag mono">{tag}</span>}
    </div>
  );
}

function MuayThaiExtras() {
  return (
    <>
      <section className="section" id="certifications">
        <div className="wrap">
          <div className="section-head">
            <div style={{ display: "grid", gap: 16 }}>
              <span className="eyebrow">Certifications</span>
              <h2 className="h-lg">
                Six grades. <span className="outline">Earned.</span>
              </h2>
            </div>
            <p className="lede">
              Progress through a graded Khan pathway. Each grading is a practical test on pads and in drills, assessed by
              a senior coach — you receive a certificate and armband (prajied) for every grade passed.
            </p>
          </div>
          <div className="grades">
            {muayThaiGrades.map((g, i) => (
              <Reveal key={g.level} delay={i * 0.06} className="grade">
                <span className="ghost">{i + 1}</span>
                <span className="band" style={{ background: g.colour }} />
                <span className="mono" style={{ color: "var(--dim)" }}>
                  {g.level}
                </span>
                <h4>{g.title}</h4>
                <p>{g.req}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="sparring" style={{ paddingTop: 0 }}>
        <div className="wrap feature-split">
          <ParallaxImg src={img.padWork} tag="Pad rounds · KSL" />
          <div style={{ display: "grid", gap: 28 }}>
            <span className="eyebrow">Sparring sessions</span>
            <h2 className="h-lg">Controlled. Coached. Earned.</h2>
            <div className="rules">
              {sparringRules.map((r, i) => (
                <div key={r.t}>
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{r.t}</strong>
                    <p>{r.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="conditioning" style={{ paddingTop: 0 }}>
        <div className="wrap feature-split">
          <div style={{ display: "grid", gap: 28 }}>
            <span className="eyebrow">Body conditioning</span>
            <h2 className="h-lg">Built to last three rounds.</h2>
            <div className="rules">
              {conditioning.map((r, i) => (
                <div key={r.t}>
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{r.t}</strong>
                    <p>{r.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <ParallaxImg src={img.punch} tag="Bag work" />
        </div>
      </section>
    </>
  );
}

function FatLossExtras() {
  return (
    <section className="section" id="bmi">
      <div className="wrap" style={{ display: "grid", gap: 48 }}>
        <div className="section-head" style={{ marginBottom: 0 }}>
          <div style={{ display: "grid", gap: 16 }}>
            <span className="eyebrow">BMI & calorie calculator</span>
            <h2 className="h-lg">
              Your <span className="outline">numbers.</span>
            </h2>
          </div>
          <p className="lede">
            BMI against both WHO and Asian-Indian cut-offs, plus resting and maintenance calories (Mifflin–St Jeor) and a
            sensible fat-loss starting point. Every figure is referenced below.
          </p>
        </div>
        <BMICalculator />
        <BMIReferences />
      </div>
    </section>
  );
}

export default function ServicePage() {
  const { slug } = useParams();
  const s = getService(slug);
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);

  if (!s) return <NotFound />;

  const idx = services.indexOf(s);
  const next = services[(idx + 1) % services.length];
  const where = branches.filter((b) => b.services.includes(s.slug));
  const titleLines = [s.name];

  return (
    <>
      <section className="page-hero" ref={hero}>
        <motion.div className="bg winter-frost" style={{ y }}>
          <img src={s.image} alt={s.name} />
        </motion.div>
        <div className="wrap page-hero-inner">
          <div className="crumbs mono">
            <Link to="/">Home</Link> / <Link to="/services">Programs</Link> / <span style={{ color: "var(--text)" }}>{s.no}</span>
          </div>
          <span className="eyebrow">{s.tagline}</span>
          <h1 className="h-xl" style={{ marginTop: 16, ...fitTitle(titleLines) }}>
            <SplitLines lines={titleLines} delay={0.3} />
          </h1>
          <Reveal delay={0.5} y={20}>
            <div className="page-hero-meta">
              {s.stats.map((st) => (
                <div key={st.label}>
                  <span className="mono">{st.label}</span>
                  <strong style={{ fontFamily: "var(--display)", fontSize: 28, lineHeight: 1 }}>
                    <CountUp value={st.value} />
                  </strong>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* intro */}
      <section className="section">
        <div className="wrap intro-grid">
          <div style={{ display: "grid", gap: 20, alignContent: "start" }}>
            <span className="eyebrow">About the program</span>
            <h2 className="h-md">{s.summary.split(" — ")[0].split(".")[0]}.</h2>
          </div>
          <Reveal className="copy">
            {s.intro.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
            <div className="chips" style={{ marginTop: 8 }}>
              {where.map((b) => (
                <Link className="chip" to={`/branches/${b.slug}`} key={b.slug}>
                  @ {b.name} →
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* pillars: side scroll */}
      <HScroll
        head={() => (
          <div className="hscroll-head">
            <div style={{ display: "grid", gap: 16 }}>
              <span className="eyebrow">Built on</span>
              <h2 className="h-lg">Six principles</h2>
            </div>
            <span className="mono muted swipe-hint">Swipe →</span>
          </div>
        )}
      >
        {s.pillars.map((p, i) => (
          <div className="pillar" key={p.title}>
            <span className="mono">{String(i + 1).padStart(2, "0")}</span>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </div>
        ))}
      </HScroll>

      {s.slug === "fat-loss" && <FatLossExtras />}
      {s.slug === "muay-thai" && <MuayThaiExtras />}

      {/* exercises */}
      <section className="section" id="exercises">
        <div className="wrap">
          <div className="section-head">
            <div style={{ display: "grid", gap: 16 }}>
              <span className="eyebrow">{s.exercises.length} movements</span>
              <h2 className="h-lg">{s.exerciseTitle}</h2>
            </div>
            <p className="lede">Tap any movement for step-by-step technique, coaching cues and how to scale it.</p>
          </div>
          <ExerciseLibrary exercises={s.exercises} />
        </div>
      </section>

      {/* sample week + who for */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ display: "grid", gap: 80 }}>
          <div style={{ display: "grid", gap: 32 }}>
            <span className="eyebrow">A sample week</span>
            <div className="week">
              {s.week.map((w, i) => (
                <Reveal key={w.day} delay={i * 0.06}>
                  <strong>{w.day}</strong>
                  <p>{w.focus}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="feature-split">
            <h2 className="h-lg">Who it's for</h2>
            <ul className="checklist">
              {s.whoFor.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section style={{ paddingBottom: 80 }}>
        <div className="wrap">
          <div className="gallery-strip">
            {s.gallery.map((g) => (
              <Reveal key={g} y={60} className="winter-frost">
                <img src={g} alt="" loading="lazy" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Link to={`/services/${next.slug}`} className="next-svc">
        <div className="wrap" style={{ display: "grid", gap: 16 }}>
          <span className="eyebrow">Next program · {next.no}</span>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 24 }}>
            <h2>{next.short}</h2>
            <span className="circle-arrow" style={{ width: 72, height: 72 }}>
              <Arrow size={22} />
            </span>
          </div>
        </div>
      </Link>
    </>
  );
}
