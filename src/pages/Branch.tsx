import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import HScroll from "../components/HScroll";
import { Arrow, Reveal, SplitLines, fitTitle, todayKey } from "../components/ui";
import { branches, getBranch, mapDirections, mapEmbed, type Slot } from "../data/branches";
import { getService } from "../data/services";
import NotFound from "./NotFound";

const days = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
const panels = ["Overview", "Services", "Timetable", "Trainers", "Location"];

export default function BranchPage() {
  const { slug } = useParams();
  const branch = getBranch(slug);
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const [filter, setFilter] = useState<string | null>(null);

  if (!branch) return <NotFound />;

  const today = todayKey();
  const classes = Array.from(
    new Set(branch.timetable.flatMap((s) => days.map((d) => s[d])).filter((c) => c !== "—")),
  );
  const svc = branch.services.map((s) => getService(s)!).filter(Boolean);
  const others = branches.filter((b) => b.slug !== branch.slug);
  const mapSrc = mapEmbed(branch);
  const dirUrl = mapDirections(branch);

  const cell = (slot: Slot, d: (typeof days)[number]) => {
    const c = slot[d];
    if (c === "—") return <span className="cls empty">—</span>;
    const state = filter ? (c === filter ? "hit" : "miss") : "";
    return <span className={`cls ${state}`}>{c}</span>;
  };

  return (
    <>
      <section className="page-hero" ref={hero}>
        <motion.div className="bg winter-frost" style={{ y }}>
          <img src={branch.image} alt={`${branch.name} training floor`} />
        </motion.div>
        <div className="wrap page-hero-inner">
          <div className="crumbs mono">
            <Link to="/">Home</Link> / <Link to="/#branches">Branches</Link> / <span style={{ color: "var(--text)" }}>{branch.short}</span>
          </div>
          <span className="eyebrow">{branch.area}</span>
          <h1 className="h-xl" style={{ marginTop: 16, ...fitTitle([branch.name]) }}>
            <SplitLines lines={[branch.name]} delay={0.2} />
          </h1>
          <Reveal delay={0.5} y={20}>
            <div className="page-hero-meta">
              <div>
                <span className="mono">Mon – Sat</span>
                <strong>{branch.hours.weekdays}</strong>
              </div>
              <div>
                <span className="mono">Sunday</span>
                <strong>{branch.hours.sunday}</strong>
              </div>
              <div>
                <span className="mono">Space</span>
                <strong>{branch.floors}</strong>
              </div>
              <div>
                <span className="mono">Programs</span>
                <strong>{svc.length} on the timetable</strong>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <HScroll
        head={({ active, goTo }) => (
          <div className="hscroll-head" style={{ alignItems: "center", flexWrap: "wrap" }}>
            <h2 className="h-md">Explore {branch.name}</h2>
            <div className="panel-nav" role="tablist">
              {panels.map((p, i) => (
                <button key={p} role="tab" aria-selected={active === i} className={active === i ? "on" : ""} onClick={() => goTo(i)}>
                  {String(i + 1).padStart(2, "0")} {p}
                </button>
              ))}
            </div>
          </div>
        )}
      >
        {/* 01 overview */}
        <article className="panel">
          <div className="panel-head">
            <span className="mono">01 / Overview</span>
          </div>
          <div className="panel-body two-col">
            <div style={{ display: "grid", gap: 24, alignContent: "start" }}>
              <h3 className="h-md">The floor</h3>
              <p className="lede">{branch.blurb}</p>
              <div className="chips">
                {branch.amenities.map((a) => (
                  <span className="chip" key={a}>
                    {a}
                  </span>
                ))}
              </div>
            </div>
            <div className="mosaic winter-frost">
              {branch.gallery.slice(0, 3).map((g) => (
                <img key={g} src={g} alt="" loading="lazy" />
              ))}
            </div>
          </div>
        </article>

        {/* 02 services */}
        <article className="panel">
          <div className="panel-head">
            <span className="mono">02 / Services</span>
            <Link to="/services" className="mono muted">
              All programs →
            </Link>
          </div>
          <h3 className="h-md">What's on here</h3>
          <div className="panel-body svc-grid" style={{ alignContent: "start" }}>
            {svc.map((s) => (
              <Link to={`/services/${s.slug}`} className="svc-tile winter-frost" key={s.slug}>
                <img src={s.image} alt="" loading="lazy" />
                <div>
                  <h4>{s.name}</h4>
                  <p>{s.tagline}</p>
                </div>
                <span className="circle-arrow">
                  <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </article>

        {/* 03 timetable */}
        <article className="panel" style={{ width: "min(92vw, 1180px)" }}>
          <div className="panel-head" style={{ flexWrap: "wrap" }}>
            <span className="mono">03 / Timetable</span>
            <div className="tt-filter" role="group" aria-label="Highlight a class">
              <button className={filter === null ? "on" : ""} onClick={() => setFilter(null)}>
                All
              </button>
              {classes.map((c) => (
                <button key={c} className={filter === c ? "on" : ""} onClick={() => setFilter(filter === c ? null : c)}>
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="panel-body tt-wrap">
            <table className="tt">
              <thead>
                <tr>
                  <th>Time</th>
                  {days.map((d) => (
                    <th key={d} className={d === today ? "today" : ""}>
                      {d}
                      {d === today ? " · today" : ""}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {branch.timetable.map((slot) => (
                  <tr key={slot.time}>
                    <td className="time">{slot.time}</td>
                    {days.map((d) => (
                      <td key={d} className={d === today ? "today" : ""}>
                        {cell(slot, d)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="note">Open gym runs all day during opening hours. Class times can change — confirm at the front desk.</p>
        </article>

        {/* 04 trainers */}
        <article className="panel">
          <div className="panel-head">
            <span className="mono">04 / Trainers</span>
          </div>
          <h3 className="h-md">Your coaches</h3>
          <div className="panel-body trainer-row">
            {branch.trainers.map((t) => (
              <div className="trainer winter-frost" key={t.name}>
                <img src={t.image} alt="" loading="lazy" />
                <span className="mono">{t.role}</span>
                <h4>{t.name}</h4>
                <p>
                  {t.focus} · {t.years} yrs
                </p>
              </div>
            ))}
          </div>
        </article>

        {/* 05 location */}
        <article className="panel">
          <div className="panel-head">
            <span className="mono">05 / Location</span>
          </div>
          <div className="panel-body two-col">
            <div className="kv" style={{ alignContent: "start" }}>
              <h3 className="h-md">Find us</h3>
              <div>
                <span className="mono">Address</span>
                <span>{branch.address}</span>
              </div>
              <div>
                <span className="mono">Hours</span>
                <span>
                  Mon–Sat {branch.hours.weekdays} · Sun {branch.hours.sunday}
                </span>
              </div>
              <div>
                <span className="mono">Phone</span>
                <a href={`tel:${branch.phone.replace(/\s/g, "")}`}>{branch.phone}</a>
              </div>
              <a className="btn btn-primary" href={dirUrl} target="_blank" rel="noreferrer" style={{ justifySelf: "start" }}>
                Get directions <Arrow />
              </a>
            </div>
            <iframe className="map" title={`Map of ${branch.name}`} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </article>
      </HScroll>

      <section className="section">
        <div className="wrap" style={{ display: "grid", gap: 32 }}>
          <span className="eyebrow">Other branches</span>
          <div className="other-branches">
            {others.map((b) => (
              <Link to={`/branches/${b.slug}`} className="ob-card winter-frost" key={b.slug}>
                <img src={b.image} alt="" loading="lazy" />
                <span className="mono muted">{b.area}</span>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 16 }}>
                  <h3>{b.name}</h3>
                  <span className="circle-arrow">
                    <Arrow />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
