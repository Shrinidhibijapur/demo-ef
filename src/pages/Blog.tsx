import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link, useParams } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import { real } from "../data/images";
import { Arrow, Reveal, SplitLines } from "../components/ui";
import { getPost, posts } from "../data/site";
import NotFound from "./NotFound";

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export function BlogIndex() {
  const [lead, ...rest] = posts;
  return (
    <>
      <PageIntro
        crumb="Blog"
        eyebrow="Journal"
        lines={["Our Blog"]}
        image={real.kslStrength}
        lede="Training, nutrition and the science behind our programs — written by our coaches."
      />
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap" style={{ display: "grid", gap: 48 }}>
          <Reveal>
            <Link to={`/blog/${lead.slug}`} className="post-lead">
              <div className="post-img winter-frost">
                <img src={lead.image} alt="" />
              </div>
              <div style={{ display: "grid", gap: 16, alignContent: "center" }}>
                <span className="mono" style={{ color: "var(--accent)" }}>
                  {lead.tag} · {fmt(lead.date)} · {lead.read}
                </span>
                <h2 className="h-md">{lead.title}</h2>
                <p className="lede">{lead.excerpt}</p>
                <span className="btn" style={{ justifySelf: "start" }}>
                  Read article <Arrow />
                </span>
              </div>
            </Link>
          </Reveal>
          <div className="post-grid">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.07}>
                <Link to={`/blog/${p.slug}`} className="post-card">
                  <div className="post-img winter-frost">
                    <img src={p.image} alt="" loading="lazy" />
                  </div>
                  <span className="mono" style={{ color: "var(--accent)" }}>
                    {p.tag} · {p.read}
                  </span>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);
  if (!post) return <NotFound />;
  const next = posts[(posts.indexOf(post) + 1) % posts.length];

  return (
    <article ref={ref}>
      <motion.div className="read-progress" style={{ scaleX: bar }} />
      <section className="page-intro">
        <div className="wrap post-wrap">
          <div className="crumbs mono">
            <Link to="/">Home</Link> / <Link to="/blog">Blog</Link> / <span style={{ color: "var(--text)" }}>{post.tag}</span>
          </div>
          <span className="mono" style={{ color: "var(--accent)" }}>
            {fmt(post.date)} · {post.read} read
          </span>
          <h1 className="h-lg" style={{ marginTop: 16 }}>
            <SplitLines lines={[post.title]} delay={0.3} />
          </h1>
        </div>
      </section>
      <div className="wrap">
        <Reveal>
          <div className="post-hero winter-frost">
            <img src={post.image} alt="" />
          </div>
        </Reveal>
      </div>
      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap post-wrap post-body">
          <p className="lede" style={{ color: "var(--text)" }}>
            {post.excerpt}
          </p>
          {post.body.map((b, i) => (
            <div key={i}>
              {b.h && <h2>{b.h}</h2>}
              <p>{b.p}</p>
            </div>
          ))}
        </div>
      </section>
      <Link to={`/blog/${next.slug}`} className="next-svc">
        <div className="wrap" style={{ display: "grid", gap: 16 }}>
          <span className="eyebrow">Next article</span>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 24 }}>
            <h2 style={{ fontSize: "clamp(40px, 6vw, 96px)" }}>{next.title}</h2>
            <span className="circle-arrow" style={{ width: 72, height: 72 }}>
              <Arrow size={22} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
