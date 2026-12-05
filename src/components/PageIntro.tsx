import { Link } from "react-router-dom";
import { real } from "../data/images";
import { Reveal, SplitLines } from "./ui";

/** Photo banner with centred title and breadcrumb, used at the top of inner pages. */
export default function PageIntro({
  crumb,
  eyebrow,
  lines,
  lede,
  image = real.kslCardioRow,
}: {
  crumb: string;
  eyebrow: string;
  lines: React.ReactNode[];
  lede: string;
  image?: string;
}) {
  return (
    <section className="page-intro">
      <div className="bg winter-frost">
        <img src={image} alt="" />
      </div>
      <div className="wrap">
        <div className="crumbs" style={{ justifyContent: "center", marginBottom: 0 }}>
          <Link to="/">Home</Link> / <span style={{ color: "var(--text)" }}>{crumb}</span>
        </div>
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="h-xl">
          <SplitLines lines={lines} delay={0.15} />
        </h1>
        <Reveal delay={0.35} y={16}>
          <p className="lede" style={{ margin: "0 auto", color: "#dfe6f1" }}>
            {lede}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
