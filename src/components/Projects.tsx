import { ArrowUpRight, Star } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { TiltCard } from "./ui/TiltCard";
import { projects } from "../data/content";
import "./Projects.css";

function ProjectCard({ p, n }: { p: (typeof projects)[number]; n: string }) {
  return (
    <TiltCard className={`proj ${p.featured ? "proj--featured" : ""}`}>
      <div className="proj__inner" data-cursor="inspect">
        <div className="proj__top">
          <span className="proj__idx mono">{n}</span>
          {p.featured ? (
            <span className="proj__featured mono">
              <Star size={11} strokeWidth={2.4} fill="currentColor" /> featured
            </span>
          ) : (
            <div className="proj__tags">
              {p.tags.slice(0, 2).map((t) => (
                <span key={t} className="proj__tag mono">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="proj__body">
          <h3 className="proj__title">{p.title}</h3>
          <p className="proj__blurb">{p.blurb}</p>
          {p.highlights && (
            <ul className="proj__highlights">
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="proj__foot">
          {/* cap the visible chips so long stacks don't wrap into a ragged
              third row - the remainder is counted instead */}
          <ul className="proj__stack">
            {p.stack.slice(0, 4).map((s) => (
              <li key={s} className="proj__chip mono">
                {s}
              </li>
            ))}
            {p.stack.length > 4 && (
              <li className="proj__chip proj__chip--more mono">
                +{p.stack.length - 4}
              </li>
            )}
          </ul>
          <span className="proj__go" aria-hidden>
            <ArrowUpRight size={18} strokeWidth={2.2} />
          </span>
        </div>

        <span className="proj__glow" aria-hidden />
      </div>
    </TiltCard>
  );
}

export function Projects() {
  // featured first, then the rest, in one uniform grid
  const ordered = [...projects].sort(
    (a, b) => Number(!!b.featured) - Number(!!a.featured)
  );

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <SectionHeading
          index="03"
          suite="projects"
          title={
            <>
              Things I've <em>shipped</em> & tested
            </>
          }
          lead="Eight full-stack, mobile, and automation products, built end to end, then hardened with automated and manual testing."
        />

        <div className="projects__grid">
          {ordered.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.08} className="projects__item">
              <ProjectCard p={p} n={`03.${i + 1}`} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
