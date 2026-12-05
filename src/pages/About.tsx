import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import Reviews from "../components/Reviews";
import { Arrow, CountUp, Reveal } from "../components/ui";
import { branches } from "../data/branches";
import { real } from "../data/images";
import { services } from "../data/services";
import { values } from "../data/site";

export default function About() {
  const trainers = branches.flatMap((b) => b.trainers.map((t) => ({ ...t, branch: b.navLabel })));

  return (
    <>
      <PageIntro
        crumb="About Us"
        eyebrow="About Evolution Fitness"
        lines={["About Evolution Fitness"]}
        image={real.kslCommunity}
        lede="Evolution Fitness is a coached gym in south Bengaluru, with branches in Kumaraswamy Layout and on Kanakapura Road. Strength, CrossFit, Muay Thai and programs for every age — run by coaches, not salespeople."
      />

      <section className="section" style={{ paddingTop: 32, paddingBottom: 40 }}>
        <div className="wrap feature-split">
          <Reveal>
            <div className="feature-img winter-frost">
              <img src={real.kslGroupClass} alt="Group class at Evolution Fitness" />
            </div>
          </Reveal>
          <div style={{ display: "grid", gap: 24, alignContent: "start" }}>
            <span className="eyebrow">Our story</span>
            <h2 className="h-md">A gym where someone is watching your form.</h2>
            <div className="copy" style={{ display: "grid", gap: 16, color: "var(--muted)", fontSize: 17 }}>
              <p>
                Evolution started with a simple idea: most people don't need more equipment, they need someone to show them
                how to use it — and to keep them coming back.
              </p>
              <p>
                Today both branches run the same coaching system: an assessment on day one, a program that fits your goal,
                and coaches on the floor through every session from 5 AM.
              </p>
            </div>
            <div className="stats" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              {[
                { v: "02", l: "Branches" },
                { v: `0${services.length}`, l: "Coached programs" },
              ].map((s) => (
                <div className="stat" key={s.l}>
                  <strong>
                    <CountUp value={s.v} />
                  </strong>
                  <span>{s.l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20, paddingBottom: 40 }}>
        <div className="wrap">
          <div className="section-head" style={{ marginBottom: 28 }}>
            <div style={{ display: "grid", gap: 12 }}>
              <span className="eyebrow">What we stand for</span>
              <h2 className="h-lg">Our values</h2>
            </div>
          </div>
          <div className="values-grid">
            {values.map((v, i) => (
              <div className="pillar" key={v.t}>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Reviews />

      <section className="section" style={{ paddingTop: 48, paddingBottom: 48 }}>
        <div className="wrap" style={{ display: "grid", gap: 40 }}>
          <div className="section-head" style={{ marginBottom: 0 }}>
            <div style={{ display: "grid", gap: 16 }}>
              <span className="eyebrow">The team</span>
              <h2 className="h-lg">Meet the coaches</h2>
            </div>
            <p className="lede">Certified coaches across strength, CrossFit, Muay Thai and nutrition.</p>
          </div>
          <div className="team-grid">
            {trainers.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.05}>
                <div className="trainer winter-frost" style={{ minHeight: 380 }}>
                  <img src={t.image} alt="" loading="lazy" />
                  <span className="mono">
                    {t.role} · {t.branch}
                  </span>
                  <h4>{t.name}</h4>
                  <p>
                    {t.focus} · {t.years} yrs
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="other-branches">
            {branches.map((b) => (
              <Link to={`/branches/${b.slug}`} className="ob-card winter-frost" key={b.slug}>
                <img src={b.image} alt="" loading="lazy" />
                <span className="mono muted">{b.area}</span>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 16 }}>
                  <h3>{b.navLabel}</h3>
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
