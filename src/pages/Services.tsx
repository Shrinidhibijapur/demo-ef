import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import { Arrow, Reveal } from "../components/ui";
import { real } from "../data/images";
import { services } from "../data/services";

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        crumb="Training"
        eyebrow="Our Fitness Programs"
        lines={["Training Programs"]}
        lede="Five coached programs across both branches. Open one for the full breakdown — what it is, who it's for, a sample week and every movement we teach."
        image={real.kslCardioWall}
      />
      <section className="section">
        <div className="wrap svc-cards">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.06}>
              <Link to={`/services/${s.slug}`} className="svc-card winter-frost">
                <div className="img">
                  <img src={s.image} alt="" loading="lazy" />
                </div>
                <div className="body">
                  <span className="eyebrow" style={{ color: "var(--accent)" }}>
                    {s.tagline}
                  </span>
                  <h3>{s.name}</h3>
                  <p>{s.summary}</p>
                  <span className="more">
                    View Program <Arrow />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
