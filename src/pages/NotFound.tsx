import { Link } from "react-router-dom";
import { Arrow } from "../components/ui";

export default function NotFound() {
  return (
    <section className="notfound wrap">
      <div style={{ display: "grid", gap: 24, justifyItems: "center" }}>
        <span className="eyebrow">404</span>
        <h1 className="h-xl">
          Missed <span className="outline">rep.</span>
        </h1>
        <Link to="/" className="btn btn-primary">
          Back home <Arrow />
        </Link>
      </div>
    </section>
  );
}
