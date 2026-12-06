import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { branches } from "../data/branches";
import { socials } from "../data/site";
import { openEnquiry } from "./Enquiry";
import ChristmasLights from "./ChristmasLights";
import { IconFacebook, IconInstagram, IconYouTube } from "./icons";
import { Logo, ease } from "./ui";

// Same items and order as the gym's current site menu.
const links = [
  { to: "/services", label: "Training" },
  { to: "/about", label: "About Us" },
  { to: "/membership", label: "Membership & Services" },
  { to: "/blog", label: "Blog" },
  { to: "/offers", label: "Offers" },
  { to: "/gallery", label: "Gallery" },
];

const Chevron = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
    <path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

export default function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const reduceMotion = useReducedMotion();
  const { pathname } = useLocation();
  const homeActive = pathname === "/" || pathname.startsWith("/branches");

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 20));

  useEffect(() => {
    setOpen(false);
    setDrop(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="wrap nav-inner">
          <Link to="/" aria-label="Evolution Fitness home">
            <Logo />
          </Link>

          <nav className="nav-box" aria-label="Main">
            <div className="nav-item" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}>
              <Link to="/" className={`nav-link ${homeActive ? "active" : ""}`} aria-haspopup="true" aria-expanded={drop} onFocus={() => setDrop(true)}>
                Home <Chevron />
              </Link>
              <AnimatePresence>
                {drop && (
                  <motion.div
                    className="dropdown"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2, ease }}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) setDrop(false);
                    }}
                  >
                    {branches.map((b) => (
                      <Link key={b.slug} to={`/branches/${b.slug}`} className={pathname === `/branches/${b.slug}` ? "on" : ""}>
                        {b.navLabel}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className="nav-link">
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            {socials.facebook && (
              <a className="social" href={socials.facebook} target="_blank" rel="noreferrer" aria-label="Evolution Fitness on Facebook">
                <IconFacebook />
              </a>
            )}
            {socials.instagram && (
              <a className="social" href={socials.instagram} target="_blank" rel="noreferrer" aria-label="Evolution Fitness on Instagram">
                <IconInstagram />
              </a>
            )}
            {socials.youtube && (
              <a className="social" href={socials.youtube} target="_blank" rel="noreferrer" aria-label="Evolution Fitness on YouTube">
                <IconYouTube />
              </a>
            )}
            <button className="btn-enquire nav-art" onClick={() => openEnquiry()}>
              <motion.span
                className="nav-art-image"
                aria-hidden="true"
                animate={reduceMotion ? undefined : { x: [0, 2, 0, -1, 0], y: [0, -2, 0, -2, 0] }}
                transition={{ duration: 1.15, ease: "easeInOut", repeat: Infinity }}
              />
              <span className="nav-art-label">Enquire Now</span>
            </button>
          </div>

          <button className={`nav-burger ${open ? "open" : ""}`} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span />
            <span />
          </button>
        </div>
        <ChristmasLights className="christmas-lights-nav" />
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease }}
          >
            <Link to="/">Home</Link>
            {branches.map((b) => (
              <Link key={b.slug} to={`/branches/${b.slug}`} className="sub">
                {b.navLabel}
              </Link>
            ))}
            {links.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
            <button
              className="btn-enquire nav-art"
              onClick={() => {
                setOpen(false);
                openEnquiry();
              }}
            >
              <motion.span
                className="nav-art-image"
                aria-hidden="true"
                animate={reduceMotion ? undefined : { x: [0, 2, 0, -1, 0], y: [0, -2, 0, -2, 0] }}
                transition={{ duration: 1.15, ease: "easeInOut", repeat: Infinity }}
              />
              <span className="nav-art-label">Enquire Now</span>
            </button>
            <div className="socials" style={{ display: "flex", gap: 8, marginTop: 16 }}>
              {socials.facebook && (
                <a className="social" href={socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" style={{ padding: 0, border: 0 }}>
                  <IconFacebook />
                </a>
              )}
              {socials.instagram && (
                <a className="social" href={socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" style={{ padding: 0, border: 0 }}>
                  <IconInstagram />
                </a>
              )}
              {socials.youtube && (
                <a className="social" href={socials.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" style={{ padding: 0, border: 0 }}>
                  <IconYouTube />
                </a>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
