import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  MapPin,
  Phone,
} from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { SplitText } from "./ui/SplitText";
import { Magnetic } from "./ui/Magnetic";
import { profile, testSuite } from "../data/content";
import "./Contact.css";

export function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal>
          <p className="contact__eyebrow mono">
            <span className="contact__idx">06</span> describe(<b>"contact"</b>)
          </p>
        </Reveal>

        <SplitText as="h2" className="contact__title" stagger={0.05} amount={0.5}>
          The last test:
          <br />
          <em>let's talk.</em>
        </SplitText>

        <Reveal delay={0.12}>
          <p className="contact__lead">
            {profile.status}. If you need someone who tests like the user is about to do
            something strange - I'd love to hear from you.
          </p>
        </Reveal>

        <Reveal delay={0.16}>
          <Magnetic strength={0.25}>
            <a href={`mailto:${profile.email}`} className="contact__email" data-cursor="email me">
              {profile.email}
              <ArrowUpRight size={30} strokeWidth={1.8} />
            </a>
          </Magnetic>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="contact__row">
            <a href={`tel:${profile.phoneHref}`} className="contact__pill mono" data-cursor="call">
              <Phone size={15} /> {profile.phone}
            </a>
            <span className="contact__pill mono">
              <MapPin size={15} /> {profile.location}
            </span>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact__pill mono"
              data-cursor="visit"
            >
              <Linkedin size={15} /> LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="contact__pill mono"
              data-cursor="visit"
            >
              <Github size={15} /> GitHub
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="contact__pill contact__pill--accent mono"
              data-cursor="download"
            >
              <Download size={15} /> Résumé
            </a>
          </div>
        </Reveal>
      </div>

      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__brand">
            <span className="footer__mark">CB</span>
            <span className="mono footer__name">{profile.name}</span>
          </div>
          <p className="footer__note mono">
            <span className="footer__ok">✓ {testSuite.length} passed</span> · built with
            React, Three.js & Framer Motion
          </p>
          <motion.a
            href="#top"
            className="footer__top mono"
            data-cursor="top"
            whileHover={{ y: -3 }}
          >
            back to top ↑
          </motion.a>
        </div>
      </footer>
    </section>
  );
}
