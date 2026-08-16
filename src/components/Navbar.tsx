import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Github, Linkedin, X } from "lucide-react";
import { brand, profile } from "../data/content";
import "./Navbar.css";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // highlight the section currently occupying the middle of the viewport, so
  // the nav always answers "where am I?" during a long scroll
  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive(`#${hit.target.id}`);
      },
      // a band across the middle of the screen: only the section the reader is
      // actually looking at can win
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // lock body scroll while the mobile menu is open + close on Escape
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
    <motion.header
      className={`nav ${scrolled || open ? "is-scrolled" : ""} ${open ? "is-menu" : ""}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="nav__inner container">
        <motion.a
          href="#top"
          className="nav__brand"
          data-cursor="top"
          whileHover="hover"
          initial="rest"
          animate="rest"
          onClick={() => setOpen(false)}
        >
          <motion.span
            className="nav__brand-mark"
            variants={{
              rest: { rotate: 0, scale: 1 },
              hover: { rotate: -8, scale: 1.08 },
            }}
            transition={{ type: "spring", stiffness: 350, damping: 14 }}
          >
            <img src={brand.icon} alt={brand.name} width={22} height={22} draggable={false} />
            <motion.span
              className="nav__brand-halo"
              aria-hidden
              variants={{ rest: { opacity: 0, scale: 0.7 }, hover: { opacity: 1, scale: 1.25 } }}
              transition={{ duration: 0.35 }}
            />
          </motion.span>
          <span className="nav__brand-text mono">
            chamikara<span className="nav__brand-dim">.spec</span>
          </span>
        </motion.a>

        <nav className="nav__links" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`nav__link mono ${active === l.href ? "is-active" : ""}`}
              aria-current={active === l.href ? "true" : undefined}
              data-cursor="go"
            >
              {l.label}
              {active === l.href && (
                <motion.span
                  className="nav__link-underline"
                  layoutId="nav-underline"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
        </nav>

        <div className="nav__right">
          <span className="nav__status mono">
            <span className="nav__pulse" />
            all systems passing
          </span>
          <a
            className="nav__cta mono"
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            data-cursor="download"
          >
            Résumé
          </a>
        </div>

        {/* mobile hamburger (hidden on desktop via CSS) */}
        <button
          className={`nav__burger ${open ? "is-open" : ""}`}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </motion.header>

    {/* mobile menu overlay - portaled to body so it escapes the header's
        transform (a transformed ancestor would trap position:fixed) */}
    {createPortal(
      <AnimatePresence>
        {open && (
          <motion.div
            className="nav__menu"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="nav__menu-top">
              <span className="nav__menu-brand">
                <img src={brand.icon} alt={brand.name} width={22} height={22} draggable={false} />
                <span className="mono">
                  chamikara<span className="nav__brand-dim">.spec</span>
                </span>
              </span>
              <button className="nav__menu-close" onClick={() => setOpen(false)} aria-label="Close menu">
                <X size={20} strokeWidth={2} />
              </button>
            </div>

            <nav className="nav__menu-links" aria-label="Mobile">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  className="nav__menu-link"
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.14 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="nav__menu-idx mono">0{i + 1}</span>
                  {l.label}
                </motion.a>
              ))}
            </nav>

            <motion.div
              className="nav__menu-foot"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.46, duration: 0.5 }}
            >
              <span className="nav__status mono">
                <span className="nav__pulse" />
                all systems passing
              </span>
              <div className="nav__menu-actions">
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="nav__menu-social" aria-label="LinkedIn">
                  <Linkedin size={18} />
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="nav__menu-social" aria-label="GitHub">
                  <Github size={18} />
                </a>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="nav__cta mono"
                  onClick={() => setOpen(false)}
                >
                  Résumé
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
    )}
    </>
  );
}
