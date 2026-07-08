import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { profile, softSkills } from "../data/content";
import "./About.css";

const facts = [
  { k: "role", v: "QA Engineer" },
  { k: "based", v: "Colombo, Sri Lanka" },
  { k: "studying", v: "BSc Computer Science · UCSC" },
  { k: "focus", v: "Automation + Manual QA" },
  { k: "status", v: profile.status },
];

export function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionHeading
          index="00"
          suite="about"
          title={
            <>
              I make sure it <em>works</em> - then I try to break it.
            </>
          }
          lead="The kind of tester who reads the requirement twice and then asks what happens when the user does the one thing nobody planned for."
        />

        <div className="about__grid">
          <Reveal className="about__prose">
            <p>{profile.summary}</p>
            <p>
              My days run between writing Playwright automation for UI and API flows,
              designing manual test cases, and validating backend services with Swagger
              and Postman - then chasing every defect through to resolution alongside the
              dev team. I care about the edge cases: the empty state, the slow network,
              the input nobody expected.
            </p>

            <div className="about__soft">
              {softSkills.map((s) => (
                <span key={s} className="about__soft-chip mono" data-cursor="">
                  {s}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1} className="about__panel">
            <div className="about__panel-bar mono">
              <span className="about__panel-dot" />
              profile.assert.ts
            </div>
            <ul className="about__facts mono">
              {facts.map((f) => (
                <li key={f.k} className="about__fact">
                  <span className="about__fact-ok">✓</span>
                  <span className="about__fact-k">{f.k}</span>
                  <span className="about__fact-dots" aria-hidden />
                  <span className="about__fact-v">{f.v}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
