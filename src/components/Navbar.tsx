import { motion } from "framer-motion";
import { useEffect, useState } from "react";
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className={`nav ${scrolled ? "is-scrolled" : ""}`}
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
            <a key={l.href} href={l.href} className="nav__link mono" data-cursor="go">
              {l.label}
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
      </div>
    </motion.header>
  );
}
