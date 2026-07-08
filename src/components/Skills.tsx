import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal, staggerParent, staggerChild } from "./ui/Reveal";
import { skillGroups } from "../data/content";
import "./Skills.css";

export function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <SectionHeading
          index="02"
          suite="skills"
          title={
            <>
              Coverage <em>report</em>
            </>
          }
          lead="The stacks and tools I test with, build with, and reach for, grouped by where they live in the workflow."
        />

        <div className="skills__grid">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.key} delay={gi * 0.06} className="skills__group">
              <div className="skills__group-head">
                <h3 className="skills__group-title mono">{group.category}</h3>
                <span className="skills__group-count mono">
                  {group.skills.length} tools
                </span>
              </div>

              <motion.ul
                className="skills__list"
                variants={staggerParent}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
              >
                {group.skills.map((s) => (
                  <motion.li
                    key={s.name}
                    className="skills__chip"
                    variants={staggerChild}
                    data-cursor=""
                  >
                    <Check size={13} strokeWidth={3} className="skills__chip-ok" />
                    {s.name}
                    {s.note && <span className="skills__note mono">{s.note}</span>}
                  </motion.li>
                ))}
              </motion.ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
