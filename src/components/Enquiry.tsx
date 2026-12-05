import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { branches, whatsappUrl } from "../data/branches";
import { services } from "../data/services";

const EVENT = "open-enquiry";

/** Opens the enquiry drawer from anywhere, optionally pre-selecting what the visitor is interested in. */
export const openEnquiry = (interest?: string) => window.dispatchEvent(new CustomEvent(EVENT, { detail: interest }));

export const interests = [...services.map((s) => s.name), "Personal training", "Membership plans", "Something else"];

/** Name / phone / branch / interest form. Submitting opens WhatsApp with the details filled in. */
export function ContactForm({ interest, onSent }: { interest?: string; onSent?: () => void }) {
  const [form, setForm] = useState({ name: "", phone: "", branch: branches[0].slug, interest: interest ?? interests[0], message: "" });

  useEffect(() => {
    if (interest) setForm((f) => ({ ...f, interest }));
  }, [interest]);

  const branch = branches.find((b) => b.slug === form.branch)!;
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      "Hi Evolution Fitness, I'd like to enquire.",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Branch: ${branch.navLabel}`,
      `Interested in: ${form.interest}`,
      form.message && `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappUrl(branch, text), "_blank", "noopener");
    onSent?.();
  };

  return (
    <form className="enquiry-form" onSubmit={submit}>
      <div className="row">
        <label>
          <span>Name</span>
          <input required value={form.name} onChange={set("name")} autoComplete="name" placeholder="Your name" />
        </label>
        <label>
          <span>Phone Number</span>
          <input required type="tel" inputMode="tel" pattern="[0-9+\s\-]{8,}" value={form.phone} onChange={set("phone")} autoComplete="tel" placeholder="Phone" />
        </label>
      </div>
      <div className="row">
        <label>
          <span>Branch</span>
          <select value={form.branch} onChange={set("branch")}>
            {branches.map((b) => (
              <option key={b.slug} value={b.slug}>
                {b.navLabel}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Interested In</span>
          <select value={form.interest} onChange={set("interest")}>
            {interests.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        <span>Message</span>
        <textarea rows={4} value={form.message} onChange={set("message")} placeholder="Message (optional)" />
      </label>
      <button className="btn btn-primary" type="submit">
        Send Enquiry
      </button>
    </form>
  );
}

export default function Enquiry() {
  const [open, setOpen] = useState(false);
  const [interest, setInterest] = useState<string | undefined>();

  useEffect(() => {
    const on = (e: Event) => {
      setInterest((e as CustomEvent<string | undefined>).detail);
      setOpen(true);
    };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="drawer-backdrop" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Enquire now"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <button className="drawer-close" onClick={() => setOpen(false)} aria-label="Close">
              ×
            </button>
            <div style={{ display: "grid", gap: 10 }}>
              <span className="eyebrow">Enquire Now</span>
              <h3>Book a Free Trial</h3>
              <p className="muted">Send your details and a coach from your branch will get back to you on WhatsApp.</p>
            </div>
            <ContactForm interest={interest} onSent={() => setOpen(false)} />
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
