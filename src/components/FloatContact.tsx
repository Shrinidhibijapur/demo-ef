
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { branches, whatsappUrl } from "../data/branches";
import { IconChat, IconPhone, IconWhatsApp } from "./icons";
import { ease } from "./ui";

const callUrl = (phone: string) =>
  `tel:${phone.replace(/\D/g, "")}`;

export default function FloatContact() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const away = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };

    const esc = (e: KeyboardEvent) =>
      e.key === "Escape" && setOpen(false);

    document.addEventListener("pointerdown", away);
    window.addEventListener("keydown", esc);

    return () => {
      document.removeEventListener("pointerdown", away);
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div
      className="float-contact"
      ref={ref}
      onMouseEnter={() =>
        matchMedia("(hover: hover)").matches && setOpen(true)
      }
      onMouseLeave={() =>
        matchMedia("(hover: hover)").matches && setOpen(false)
      }
    >
      <AnimatePresence>
        {open && (
          <motion.div
            className="fc-options"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease }}
          >
            {branches.map((branch) => (
              <div className="fc-branch-options" key={branch.slug}>
                <strong className="fc-label fc-branch-label">
                  {branch.navLabel} · {branch.phone}
                </strong>

                <a
                  className="fc-option wa"
                  href={whatsappUrl(branch, "Hi Evolution Fitness, I'd like to know more.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="fc-label">WhatsApp</span>
                  <i>
                    <IconWhatsApp />
                  </i>
                </a>

                <a
                  className="fc-option call"
                  href={callUrl(branch.phone)}
                >
                  <span className="fc-label">
                    Call
                  </span>
                  <i>
                    <IconPhone />
                  </i>
                </a>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        className={`fc-main ${open ? "open" : ""}`}
        aria-label="Contact us"
        aria-expanded={open}
        onClick={() => setOpen(matchMedia("(hover: hover)").matches ? true : !open)}
      >
        <motion.span
          animate={{ rotate: open ? 90 : 0 }}
          transition={{ duration: 0.25 }}
          style={{ display: "grid" }}
        >
          {open ? <span className="fc-x">×</span> : <IconChat />}
        </motion.span>
      </button>
    </div>
  );
}
