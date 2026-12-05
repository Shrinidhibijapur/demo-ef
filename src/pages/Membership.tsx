import { Link } from "react-router-dom";
import PlanCards from "../components/PlanCards";
import PageIntro from "../components/PageIntro";
import { Arrow, Reveal } from "../components/ui";
import { services } from "../data/services";
import { extraServices } from "../data/site";
import { real } from "../data/images";

export default function Membership() {
  return (
    <>
      <PageIntro
        crumb="Membership & Services"
        eyebrow="Membership & Services"
        lines={["Membership & Services"]}
        image={real.kslCardioRow}
        lede="Every membership includes the full gym floor at your home branch, a day-one assessment and coaches on the floor. Longer plans add programs, nutrition and personal training."
      />

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <PlanCards />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div style={{ display: "grid", gap: 16 }}>
              <span className="eyebrow">Services</span>
              <h2 className="h-lg">Training programs</h2>
            </div>
            <p className="lede">Join any coached program alongside your membership. Open one for the full details.</p>
          </div>
          <div className="svc-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
            {services.map((s) => (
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
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div style={{ display: "grid", gap: 16 }}>
              <span className="eyebrow">Also included or add-on</span>
              <h2 className="h-lg">More services</h2>
            </div>
          </div>
          <div className="steps" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
            {extraServices.map((x, i) => (
              <Reveal key={x.t} delay={i * 0.05} className="step" >
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                <h3 style={{ fontSize: 34 }}>{x.t}</h3>
                <p>{x.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
