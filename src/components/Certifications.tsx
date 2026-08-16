import { motion } from "framer-motion";
import { Award, BadgeCheck } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { certifications, featuredCert } from "../data/content";
import "./Certifications.css";

function Badge({ c }: { c: (typeof certifications)[number] }) {
  return (
    <div className="cert" data-cursor="">
      <span className="cert__icon">
        <BadgeCheck size={20} strokeWidth={1.8} />
      </span>
      <div className="cert__text">
        <p className="cert__title">{c.title}</p>
        <p className="cert__meta mono">
          {c.issuer} · {c.date}
        </p>
      </div>
    </div>
  );
}

export function Certifications() {
  // duplicate the list so the marquee can loop seamlessly
  const loop = [...certifications, ...certifications];
  return (
    <section id="certifications" className="section certs">
      <div className="container">
        <SectionHeading
          index="04"
          suite="certifications"
          title={
            <>
              Verified <em>credentials</em>
            </>
          }
          lead="Six certifications across testing, cloud, and AI - led by the ISTQB Foundation Level, the industry-standard tester qualification."
        />

        {/* Featured / hero certification: ISTQB CTFL */}
        <Reveal>
          <article className="cert-hero" data-cursor="">
            <span className="cert-hero__glow" aria-hidden />
            <div className="cert-hero__badge">
              <motion.span
                className="cert-hero__ring"
                aria-hidden
                animate={{ rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              />
              <Award size={30} strokeWidth={1.8} />
              <span className="cert-hero__abbr mono">{featuredCert.abbr}</span>
            </div>

            <div className="cert-hero__body">
              <span className="cert-hero__flag mono">
                <span className="cert-hero__flag-dot" /> certified · {featuredCert.date}
              </span>
              <h3 className="cert-hero__title">{featuredCert.title}</h3>
              <p className="cert-hero__level mono">
                {featuredCert.level} · {featuredCert.issuer}
              </p>
              <p className="cert-hero__blurb">{featuredCert.blurb}</p>
            </div>
          </article>
        </Reveal>
      </div>

      <div className="certs__marquee">
        <div className="certs__track">
          {loop.map((c, i) => (
            <Badge key={`${c.title}-${i}`} c={c} />
          ))}
        </div>
      </div>
    </section>
  );
}
