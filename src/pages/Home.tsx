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

function SeasonScene({ source, mobileSource }: { source: string; mobileSource: string }) {
  return (
    <picture className="ef-season-frame-picture">
      <source media="(max-width: 760px)" srcSet={mobileSource} />
      <img className="ef-season-frame" src={source} alt="" aria-hidden="true" />
    </picture>
  );
}

function TicketScratch({ first, second }: { first: MotionValue<number>; second: MotionValue<number> }) {
  return (
    <svg className="ef-ticket-scratch" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <mask id="ef-ticket-scratch-mask">
          <rect width="100" height="100" fill="white" />
          <motion.path d="M -20 28 C 70 15, 210 45, 320 31" fill="none" stroke="black" strokeWidth="72" strokeLinecap="butt" style={{ pathLength: first }} />
          <motion.path d="M -20 73 C 90 85, 210 55, 320 72" fill="none" stroke="black" strokeWidth="72" strokeLinecap="butt" style={{ pathLength: second }} />
        </mask>
        <linearGradient id="ef-ticket-foil" x2="0.9" y2="1">
          <stop stopColor="#a7a8a8" />
          <stop offset=".45" stopColor="#e5e5e2" />
          <stop offset=".72" stopColor="#c9c9c6" />
          <stop offset="1" stopColor="#a1a2a2" />
        </linearGradient>
      </defs>
      <g mask="url(#ef-ticket-scratch-mask)">
        <rect x="1" y="1" width="298" height="98" rx="8" fill="url(#ef-ticket-foil)" />
      </g>
    </svg>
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
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const storyRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: storyRef, offset: ["start start", "end end"] });
  const closedOpacity = useTransform(scrollYProgress, [0, 0.12, 0.2], [1, 1, 0]);
  const openOpacity = useTransform(scrollYProgress, [0.12, 0.2, 0.36, 0.44], [0, 1, 1, 0]);
  const glowOpacity = useTransform(scrollYProgress, [0.15, 0.23, 0.36, 0.44], [0, 0.95, 0.78, 0]);
  const glowScale = useTransform(scrollYProgress, [0.15, 0.3, 0.44], [0.72, 1.08, 1.5]);
  const ticketOpacity = useTransform(scrollYProgress, [0.32, 0.44, 0.93, 1], [0, 1, 1, 0]);
  const ticketY = useTransform(scrollYProgress, [0.32, 0.44], [140, 0]);
  const ticketScale = useTransform(scrollYProgress, [0.32, 0.44], [0.42, 1]);
  const ticketRotate = useTransform(scrollYProgress, [0.32, 0.44], [-5, 0]);
  const firstScratch = useTransform(scrollYProgress, [0.5, 0.61], [0, 1]);
  const secondScratch = useTransform(scrollYProgress, [0.62, 0.73], [0, 1]);
  const prizeOpacity = useTransform(secondScratch, [0, 0.35, 1], [0, 0.24, 1]);
  const promptOpacity = useTransform(scrollYProgress, [0.62, 0.69, 0.74], [1, 0.55, 0]);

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
          <div className="ef-season-visual" />
          <motion.div className="ef-season-box-scene" style={{ opacity: reducedMotion ? 0 : closedOpacity }}>
            <SeasonScene source="/christmas/scene-01.jpg" mobileSource="/christmas/scene-mobile-01.jpg" />
          </motion.div>
          <motion.div className="ef-season-box-scene" style={{ opacity: reducedMotion ? 0 : openOpacity }}>
            <SeasonScene source="/christmas/scene-open-empty.jpg" mobileSource="/christmas/scene-mobile-open-empty.jpg" />
          </motion.div>
          <div className="ef-season-shade" />
          <div className="ef-season-grain" />
          <motion.div className="ef-season-glow" aria-hidden="true" style={{ opacity: reducedMotion ? 0 : glowOpacity, scale: reducedMotion ? 0 : glowScale }} />
          <div className="ef-season-layout">
            <div className="ef-season-copy">
              <h1>Make this <br /><em>Christmas</em> stronger.</h1>
              <p className="ef-season-intro">Good things take work. Find your rhythm, train with people who know your name, and carry that strength into the new year.</p>
              <div className="ef-season-actions">
                <button className="ef-season-primary" onClick={() => openEnquiry()}>Talk to our team <Arrow size={17} /></button>
                <a className="ef-season-secondary" href="#branches">Find your branch <span aria-hidden="true">↓</span></a>
              </div>
              <div className="ef-season-footnote"><span>Two Bengaluru locations</span><span>Coached training, every day</span></div>
            </div>
          </div>
          <motion.div
            className="ef-season-ticket-anchor"
          >
            <motion.span className="ef-season-ticket-string" aria-hidden="true" style={{ opacity: reducedMotion ? 1 : ticketOpacity }} />
            <motion.article
              className="ef-season-ticket"
              aria-label="Christmas and New Year 2027 offer: annual membership at 24 rupees per day"
              style={{ opacity: reducedMotion ? 1 : ticketOpacity, y: reducedMotion ? 0 : ticketY, scale: reducedMotion ? 1 : ticketScale, rotate: reducedMotion ? 0 : ticketRotate }}
            >
              <img className="ef-season-ticket-art" src="/christmas/ticket-cutout.png" alt="" aria-hidden="true" />
              <div className="ef-ticket-prize">
                <motion.span className="ef-ticket-prize-prompt" style={{ opacity: reducedMotion ? 0 : promptOpacity }}>Scratch to reveal<br />your offer</motion.span>
                <motion.div className="ef-ticket-prize-copy" style={{ opacity: reducedMotion ? 1 : prizeOpacity }}>
                  <strong>₹24<span>/day</span></strong>
                  <small>Annual membership</small>
                </motion.div>
                <TicketScratch first={firstScratch} second={secondScratch} />
              </div>
            </motion.article>
          </motion.div>
          <div className="ef-season-scroll"><span>Scroll to open your gift</span><i /></div>
          <div className="ef-season-endnote" aria-hidden="true"><span>Strength is a gift you build.</span><span>Keep it moving</span></div>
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
