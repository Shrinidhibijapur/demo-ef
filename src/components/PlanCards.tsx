import { plans } from "../data/site";
import { openEnquiry } from "./Enquiry";
import { Reveal } from "./ui";

export default function PlanCards() {
  return (
    <div className="plans">
      {plans.map((p, i) => (
        <Reveal key={p.name} delay={i * 0.06} className={`plan winter-frost ${p.featured ? "featured" : ""}`}>
          {p.featured && <span className="plan-badge mono">Most Popular</span>}
          <h3>{p.name} Plan</h3>
          <div className="plan-price">
            <strong className={p.price ? "" : "ask"}>{p.price ? `₹${p.price.toLocaleString("en-IN")}` : "Price on enquiry"}</strong>
            <small>
              {p.months} {p.months === 1 ? "Month" : "Months"}
            </small>
          </div>
          <span className="incl">What's included:</span>
          <ul className="tick-list">
            {p.perks.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
          <button className={p.featured ? "btn btn-primary" : "btn"} onClick={() => openEnquiry("Membership plans")}>
            Enquire Now
          </button>
        </Reveal>
      ))}
    </div>
  );
}
