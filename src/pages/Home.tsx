import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Carousel from "../components/Carousel";
import { openEnquiry } from "../components/Enquiry";
import { IconArrowRight, IconLifeRing, IconList, IconPlusCircle, IconQuote, IconUser, IconUsers } from "../components/icons";
import { Arrow, CountUp, Reveal, ease } from "../components/ui";
import { branches } from "../data/branches";
import { real } from "../data/images";
import { gallery, posts, reviews } from "../data/site";
import "../christmas-home.css";

// Home page laid out like the gym's original site (seomantras.in/evolution-fitness), in the navy theme.

const features = [
  { icon: <IconLifeRing />, t: "Best Fitness Center", d: "Elevate your fitness journey at the premier destination for health and wellness.", bg: "/classic/feature-1.jpg", tone: "accent" },
  { icon: <IconUsers />, t: "Expert Trainer", d: "Achieve your goals with the guidance of our experienced, certified fitness professionals.", bg: "/classic/feature-2.jpg", tone: "dark" },
  { icon: <IconList />, t: "Quality Equipments", d: "Train with confidence using our state-of-the-art equipment for an effective and safe workout.", bg: "/classic/feature-3.jpg", tone: "accent" },
];

const why = [
  {
    t: "Diverse Fitness Options:",
    d: "Whether you're into bodybuilding, CrossFit, martial arts, or general fitness, we offer a comprehensive range of programs and services to cater to a wide variety of fitness goals and preferences.",
  },
  {
    t: "Top-Notch Facilities:",
    d: "Our fitness center is equipped with high-quality machines and equipment, providing you with a safe, comfortable, and motivating environment to work on your health and wellness.",
  },
  {
    t: "Community and Support:",
    d: "Join our inclusive fitness community, where you'll find not only professional guidance but also the encouragement and camaraderie of fellow members, making your fitness journey enjoyable and effective.",
  },
];

const counts = [
  { n: "100", l: ["Happy", "Client"] },
  { n: "50", l: ["Total", "Equipments"] },
  { n: "15", l: ["Expert", "Trainers"] },
  { n: "25", l: ["Awards", "Win"] },
  { n: "20", l: ["Personal", "Trainers"] },
  { n: "99", l: ["Customer", "Feedback"] },
];

const branchRows = [
  { b: branches[0], img: real.kslStrength },
  { b: branches[1], img: real.knrBuilding },
];

const sceneFrames = ["scene-01.jpg", "scene-seq-04.jpg", "scene-seq-07.jpg", "scene-06-v2.jpg"].map((file) => `/christmas/${file}`);
const mobileSceneFrames = ["scene-mobile-01.jpg", "scene-mobile-seq-04.jpg", "scene-mobile-seq-07.jpg", "scene-mobile-06-v2.jpg"].map((file) => `/christmas/${file}`);

function SceneFrame({ source, mobileSource, index, progress }: { source: string; mobileSource: string; index: number; progress: MotionValue<number> }) {
  const last = sceneFrames.length - 1;
  const step = 1 / last;
  const input = index === 0 ? [0, step] : index === last ? [1 - step, 1] : [(index - 1) * step, index * step, (index + 1) * step];
  const output = index === 0 ? [1, 0] : index === last ? [0, 1] : [0, 1, 0];
  const opacity = useTransform(progress, input, output);

  return (
    <picture className="ef-season-frame-picture">
      <source media="(max-width: 760px)" srcSet={mobileSource} />
      <motion.img className="ef-season-frame" src={source} alt="" aria-hidden="true" style={{ opacity }} />
    </picture>
  );
}

function Divider() {
  return (
    <svg className="ef-divider" viewBox="0 0 100 17" aria-hidden="true">
      <rect x="0" y="7" width="38" height="3" rx="1.5" />
      <rect x="62" y="7" width="38" height="3" rx="1.5" />
      <rect x="40" y="3" width="4" height="11" rx="1" />
      <rect x="56" y="3" width="4" height="11" rx="1" />
      <rect x="44" y="7" width="12" height="3" />
    </svg>
  );
}

function Title({ sub, title, light, children }: { sub?: string; title: string; light?: boolean; children?: React.ReactNode }) {
  return (
    <div className={`ef-title ${light ? "light" : ""}`}>
      {sub && <h4>{sub}</h4>}
      <h2>{title}</h2>
      <Divider />
      {children}
    </div>
  );
}

const fmtDate = (d: string) => {
  const dt = new Date(d);
  return { day: dt.getDate(), mon: dt.toLocaleString("en-IN", { month: "short" }) };
};

export default function Home() {
  const [lb, setLb] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const storyRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: storyRef, offset: ["start start", "end end"] });
  const sceneProgress = useTransform(scrollYProgress, [0, 0.65], [0, 1]);
  const sceneScale = useTransform(scrollYProgress, [0, 0.65], [1, 1.08]);
  const glowOpacity = useTransform(scrollYProgress, [0.14, 0.23, 0.38, 0.56], [0, 0.95, 0.76, 0]);
  const glowScale = useTransform(scrollYProgress, [0.14, 0.38, 0.56], [0.7, 1.1, 1.5]);
  const copyOpacity = useTransform(scrollYProgress, [0.65, 0.74], [1, 0]);
  const copyY = useTransform(scrollYProgress, [0.65, 0.74], [0, -18]);
  const storyChromeOpacity = useTransform(scrollYProgress, [0.7, 0.8], [1, 0]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(media.matches);
    updateMotion();
    media.addEventListener("change", updateMotion);

    return () => media.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    if (lb === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLb(null);
      if (e.key === "ArrowRight") setLb((v) => (v === null ? v : (v + 1) % gallery.length));
      if (e.key === "ArrowLeft") setLb((v) => (v === null ? v : (v - 1 + gallery.length) % gallery.length));
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [lb]);

  return (
    <div className="ef ef-christmas-home">
      {/* ---------- CHRISTMAS CAMPAIGN ---------- */}
      <section className="ef-season-story" ref={storyRef}>
        <div className={`ef-season-stage ${reducedMotion ? "reduced-motion" : ""}`}>
          <motion.div className="ef-season-visual winter-frost" style={{ scale: sceneScale }}>
            {sceneFrames.map((source, index) => <SceneFrame key={source} source={source} mobileSource={mobileSceneFrames[index]} index={index} progress={sceneProgress} />)}
          </motion.div>
          <motion.div className="ef-season-shade" />
          <div className="ef-season-grain" />
          <motion.div className="ef-season-glow" aria-hidden="true" style={{ opacity: glowOpacity, scale: glowScale }} />
          <div className="ef-season-layout">
            <motion.div className="ef-season-copy" style={{ opacity: copyOpacity, y: copyY }}>
              <h1>Make this <br /><em>Christmas</em> stronger.</h1>
              <p className="ef-season-intro">Good things take work. Find your rhythm, train with people who know your name, and carry that strength into the new year.</p>
              <div className="ef-season-actions">
                <button className="ef-season-primary" onClick={() => openEnquiry()}>Talk to our team <Arrow size={17} /></button>
                <a className="ef-season-secondary" href="#branches">Find your branch <span aria-hidden="true">↓</span></a>
              </div>
              <div className="ef-season-footnote"><span>Two Bengaluru locations</span><span>Coached training, every day</span></div>
            </motion.div>
          </div>
          <motion.div className="ef-season-scroll" style={{ opacity: storyChromeOpacity }}><span>Scroll to reveal the gym</span><i /></motion.div>
          <motion.div className="ef-season-progress" style={{ scaleX: scrollYProgress, opacity: storyChromeOpacity }} />
          <motion.div className="ef-season-endnote" aria-hidden="true" style={{ opacity: storyChromeOpacity }}><span>Strength is a gift you build.</span><span>Keep it moving</span></motion.div>
        </div>
      </section>

      {/* ---------- BRANCHES ---------- */}
      <section className="ef-season-branches" id="branches">
        <div className="ef-container">
          <div className="ef-branches-heading">
            <div><h2>Two branches.<br /><em>One strong community.</em></h2></div>
            <p>Choose the Evolution Fitness location that works for you. Both are built for focused training and real progress.</p>
          </div>
          <div className="ef-branch-grid">
            {branchRows.map(({ b, img }) => (
              <Link to={`/branches/${b.slug}`} className="ef-branch-card winter-frost" key={b.slug}>
                <img src={img} alt={`${b.name} branch`} />
                <span className="ef-branch-index">{b.short}</span>
                <span className="ef-branch-card-copy"><strong>{b.navLabel}</strong><span>{b.area}</span></span>
                <span className="ef-branch-arrow" aria-hidden="true"><Arrow size={19} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FEATURE TILES ---------- */}
      <section className="ef-features">
        {features.map((f, i) => (
          <Reveal key={f.t} delay={i * 0.1} y={30} className={`ef-feature winter-frost ${f.tone}`}>
            <div className="ef-feature-bg" style={{ backgroundImage: `url(${f.bg})` }} />
            <div className="ef-feature-body">
              <span className="ef-feature-icon">{f.icon}</span>
              <h4>{f.t}</h4>
              <p>{f.d}</p>
            </div>
          </Reveal>
        ))}
      </section>

      {/* ---------- ABOUT ---------- */}
      <section className="ef-section ef-white" id="about">
        <div className="ef-container">
          <Title title="Evolution Fitness" />
          <div className="ef-about">
            <Reveal className="ef-about-text">
              <p>
                <strong>Evolution Fitness</strong> At Evolution Fitness, we are committed to transforming lives through fitness.
              </p>
              <p>
                Our journey began with a vision to create a welcoming and empowering space for individuals to reach their
                health and wellness goals. Established on the principles of passion, dedication, and expertise, our facility
                has become a thriving hub for fitness enthusiasts in the community. We take pride in our state-of-the-art gym,
                where cutting-edge equipment meets a supportive atmosphere. Whether you're a seasoned athlete or just
                starting your fitness journey, we provide the resources and guidance you need to succeed.
              </p>
              <Link to="/about" className="ef-grad-btn">
                Read More
              </Link>
            </Reveal>
            <Reveal delay={0.15} className="ef-about-img winter-frost">
              <img src={real.kslGroupClass} alt="Group class at Evolution Fitness" loading="lazy" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- WHY CHOOSE US ---------- */}
      <section className="ef-why">
        <div className="ef-why-img winter-frost" style={{ backgroundImage: "url('/classic/Personal%20Trainer%20Coaching%20a%20Dumbbell%20Curl.png')" }} />
        <div className="ef-why-panel">
          <div className="ef-why-inner">
            <Reveal>
              <h2>Why Choose Us</h2>
              <p className="ef-why-lede">
                We boast a team of certified trainers and instructors with years of experience, ensuring you receive the best
                guidance and support on your fitness journey.
              </p>
            </Reveal>
            {why.map((w, i) => (
              <Reveal key={w.t} delay={0.1 + i * 0.1} className="ef-work">
                <span className="ef-work-icon">
                  <IconArrowRight />
                </span>
                <div>
                  <h4>{w.t}</h4>
                  <p>{w.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- GALLERY ---------- */}
      <section className="ef-section ef-gallery">
        <div className="ef-container">
          <Title title="Our Gallery View" light />
          <Carousel autoplay={5000}>
            {gallery.map((g, i) => (
              <button className="ef-gallery-item winter-frost" key={g.src} onClick={() => setLb(i)} aria-label={`Open photo: ${g.caption}`}>
                <img src={g.src} alt={g.caption} loading="lazy" />
                <span className="ef-gallery-plus">
                  <IconPlusCircle />
                </span>
              </button>
            ))}
          </Carousel>
        </div>
      </section>

      {/* ---------- COUNTERS ---------- */}
      <section className="ef-counts">
        {counts.map((c, i) => (
          <div className="ef-count-pair" key={c.n + c.l[0]}>
            <div className="ef-count">
              <div className="ef-count-text">
                <h3>
                  <CountUp value={c.n} />
                </h3>
                <h4>
                  {c.l[0]}
                  <br />
                  {c.l[1]}
                </h4>
              </div>
            </div>
            <div className="ef-count-img winter-frost">
              <img src={`/classic/counter-${i + 1}.jpg`} alt="" loading="lazy" />
            </div>
          </div>
        ))}
      </section>

      {/* ---------- CLIENT REVIEWS ---------- */}
      <section className="ef-section ef-white ef-reviews" id="reviews">
        <div className="ef-container">
          <Title title="Our Client Reviews">
            <p className="ef-title-p">
              At Evolution Fitness, our clients' feedback speaks volumes about the quality of our services and the impact we
              make on their fitness and well-being. Join our community and experience the same positive results.
            </p>
          </Title>
          <Carousel autoplay={8000}>
            {reviews.map((r) => (
              <article className="ef-testi" key={r.name}>
                <div className="ef-testi-img">{r.name.charAt(0)}</div>
                <div className="ef-testi-desc">
                  <span className="ef-quote">
                    <IconQuote />
                  </span>
                  <p>{r.text}</p>
                  <h3>{r.name}</h3>
                  <span className="ef-testi-pos">
                    <span className="ef-stars">{"★".repeat(r.stars)}</span> Google Review
                  </span>
                </div>
              </article>
            ))}
          </Carousel>
        </div>
      </section>

      {/* ---------- BLOGS ---------- */}
      <section className="ef-section ef-white ef-blogs">
        <div className="ef-container">
          <Title title="Our Blogs" />
          <Carousel autoplay={7000}>
            {posts.map((p) => {
              const d = fmtDate(p.date);
              return (
                <article className="ef-blog" key={p.slug}>
                  <Link to={`/blog/${p.slug}`} className="ef-blog-img winter-frost">
                    <img src={p.image} alt="" loading="lazy" />
                  </Link>
                  <div className="ef-blog-meta">
                    <div className="ef-blog-date">
                      {d.day} <span>{d.mon}</span>
                    </div>
                    <div className="ef-blog-author">
                      <IconUser /> <span>Admin</span>
                    </div>
                  </div>
                  <h4 className="ef-blog-title">
                    <Link to={`/blog/${p.slug}`}>{p.title}</Link>
                  </h4>
                  <p className="ef-blog-dsc">{p.excerpt}</p>
                  <div className="ef-blog-btn">
                    <Link to={`/blog/${p.slug}`}>
                      Read More <Arrow size={12} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </Carousel>
        </div>
      </section>

      {/* gallery lightbox */}
      <AnimatePresence>
        {lb !== null && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLb(null)}>
            <motion.figure key={lb} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, ease }} onClick={(e) => e.stopPropagation()}>
              <div className="lightbox-photo winter-frost"><img src={gallery[lb].src} alt={gallery[lb].caption} /></div>
              <figcaption>{gallery[lb].caption}</figcaption>
            </motion.figure>
            <button
              className="lb-btn prev"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                setLb((lb - 1 + gallery.length) % gallery.length);
              }}
            >
              ‹
            </button>
            <button
              className="lb-btn next"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                setLb((lb + 1) % gallery.length);
              }}
            >
              ›
            </button>
            <button className="drawer-close lb-close" aria-label="Close" onClick={() => setLb(null)}>
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
