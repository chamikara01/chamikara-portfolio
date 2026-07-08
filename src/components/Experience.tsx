import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal, staggerParent, staggerChild } from "./ui/Reveal";
import { experience } from "../data/content";
import "./Experience.css";

const pipeline = [
  "test plan",
  "case design",
  "automate",
  "execute",
  "track defects",
  "regression",
];

export function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <SectionHeading
          index="01"
          suite="experience"
          title={
            <>
              Where I <em>run the pipeline</em>
            </>
          }
          lead="Hands-on quality assurance inside a working product team - automation, manual testing, and defect tracking end to end."
        />

        {/* CI-style stage strip */}
        <Reveal className="exp__pipeline">
          {pipeline.map((stage, i) => (
            <div key={stage} className="exp__stage">
              <span className={`exp__stage-node ${i === pipeline.length - 1 ? "is-live" : ""}`}>
                <Check size={12} strokeWidth={3} />
              </span>
              <span className="exp__stage-label mono">{stage}</span>
              {i < pipeline.length - 1 && <span className="exp__stage-wire" />}
            </div>
          ))}
        </Reveal>

        {experience.map((job) => (
          <Reveal key={job.company} className="exp__card" direction="up">
            <div className="exp__head">
              <div className="exp__title-wrap">
                <h3 className="exp__role">{job.role}</h3>
                <p className="exp__company mono">
                  @ {job.company} · {job.location}
                </p>
              </div>
              <div className="exp__meta">
                <span className={`exp__status exp__status--${job.status} mono`}>
                  <span className="exp__status-dot" />
                  {job.status}
                </span>
                <span className="exp__period mono">{job.period}</span>
              </div>
            </div>

            <motion.ul
              className="exp__points"
              variants={staggerParent}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
            >
              {job.points.map((p) => (
                <motion.li key={p} className="exp__point" variants={staggerChild}>
                  <span className="exp__point-ok">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {p}
                </motion.li>
              ))}
            </motion.ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
