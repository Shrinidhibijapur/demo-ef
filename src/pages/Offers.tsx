import { openEnquiry } from "../components/Enquiry";
import PageIntro from "../components/PageIntro";
import { real } from "../data/images";
import { Arrow, Reveal } from "../components/ui";
import { offers } from "../data/site";

export default function Offers() {
  return (
    <>
      <PageIntro
        crumb="Offers"
        eyebrow="Current offers"
        lines={["Offers"]}
        image={real.kslCardioWall}
        lede="Running offers across both branches. Terms vary by branch — send an enquiry and we'll confirm what applies to you."
      />
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap offers">
          {offers.map((o, i) => (
            <Reveal key={o.title} delay={i * 0.07} className="offer winter-frost">
              <span className="offer-no">{String(i + 1).padStart(2, "0")}</span>
              <span className="eyebrow">{o.tag}</span>
              <h3>{o.title}</h3>
              <p>{o.body}</p>
              <button className="btn" style={{ justifySelf: "start" }} onClick={() => openEnquiry(o.title === "Free trial session" ? undefined : "Membership plans")}>
                {o.cta} <Arrow />
              </button>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
