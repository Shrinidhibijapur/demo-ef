import { Link } from "react-router-dom";
import { branches, mapEmbed } from "../data/branches";
import { email, socials } from "../data/site";
import FloatContact from "./FloatContact";
import { openEnquiry } from "./Enquiry";
import { IconFacebook, IconInstagram, IconLinkedIn, IconMail, IconPhone, IconPinterest, IconX, IconYouTube } from "./icons";
import { Logo } from "./ui";

const phone = branches[0].phone;
const tel = `tel:${phone.replace(/\s/g, "")}`;

// Same social set as the original site (plus YouTube), shown in the footer and the fixed side bar.
const socialLinks = [
  { href: socials.facebook, label: "Facebook", icon: <IconFacebook />, color: "#1877f2" },
  { href: socials.twitter, label: "X (Twitter)", icon: <IconX />, color: "#000000" },
  { href: socials.instagram, label: "Instagram", icon: <IconInstagram />, color: "#e1306c" },
  { href: socials.youtube, label: "YouTube", icon: <IconYouTube />, color: "#ff0000" },
  { href: socials.linkedin, label: "LinkedIn", icon: <IconLinkedIn />, color: "#0a66c2" },
  { href: socials.pinterest, label: "Pinterest", icon: <IconPinterest />, color: "#e60023" },
].filter((s) => s.href);

export default function Footer() {
  return (
    <>
      <footer className="ef-footer">
        <div className="ef-container">
          <div className="ef-footer-top">
            <ul className="ef-sitemap">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About us</Link>
              </li>
              <li>
                <button onClick={() => openEnquiry()}>Contact us</button>
              </li>
              <li>
                <Link to="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms-and-conditions">Terms and Conditions</Link>
              </li>
            </ul>
            <ul className="ef-share">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} style={{ background: s.color }}>
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="ef-footer-middle">
            <div className="ef-footer-about">
              <Link to="/" aria-label="Evolution Fitness home">
                <Logo />
              </Link>
              <p>
                <strong>Evolution Fitness</strong> — a coached gym with branches in Kumaraswamy Layout and on Kanakapura Road
                (Yelachenahalli), Bengaluru. Strength, CrossFit, Muay Thai, fat loss and Fit at 40 programs, open from 5 AM.
              </p>
            </div>
            <div className="ef-footer-contact">
              <h6>Contact Details</h6>
              <p>
                <IconMail /> Mail : <a href={`mailto:${email}`}>{email}</a>
              </p>
              <p>
                <IconPhone /> Phone : <a href={tel}>{phone}</a>
              </p>
              {branches.map((b) => (
                <p key={b.slug} className="ef-footer-addr">
                  <Link to={`/branches/${b.slug}`}>{b.navLabel}</Link>
                  <br />
                  {b.address}
                </p>
              ))}
            </div>
            <div className="ef-footer-sub">
              <h6>For Training Program</h6>
              <p>
                <button className="ef-contact-now" onClick={() => openEnquiry()}>
                  Contact Now
                </button>{" "}
                Our team will get in touch with you
              </p>
              <iframe
                className="ef-footer-map"
                title="Map of Evolution Fitness, KS Layout"
                src={mapEmbed(branches[0])}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="ef-footer-bottom">© {new Date().getFullYear()} Evolution Fitness. All Rights Reserved.</div>
        </div>
      </footer>

      {/* fixed social bar on the right edge, like the original */}
      <div className="ef-icon-bar" aria-label="Social links">
        {socialLinks.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} style={{ background: s.color }}>
            {s.icon}
          </a>
        ))}
      </div>

      <FloatContact />
    </>
  );
}
