import { GraduationCap, Users } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { education, leadership } from "../data/content";
import "./Journey.css";

export function Journey() {
  return (
    <section id="journey" className="section journey">
      <div className="container">
        <SectionHeading
          index="05"
          suite="journey"
          title={
            <>
              Beyond the <em>test suite</em>
            </>
          }
          lead="Where I'm learning, and where I lead - the context behind the engineer."
        />

        <div className="journey__grid">
          {/* education timeline */}
          <div className="journey__col">
            <h3 className="journey__col-title mono">
              <GraduationCap size={16} strokeWidth={2} /> education
            </h3>
            <ol className="jt">
              {education.map((e, i) => (
                <Reveal as="li" key={`${e.school}-${e.period}`} delay={i * 0.08} className="jt__item">
                  <span className="jt__node" />
                  <div className="jt__body">
                    <div className="jt__top">
                      <span className="jt__period mono">{e.period}</span>
                    </div>
                    <p className="jt__school">{e.school}</p>
                    <p className="jt__detail">{e.detail}</p>
                    {e.meta && <p className="jt__meta mono">{e.meta}</p>}
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>

          {/* leadership */}
          <div className="journey__col">
            <h3 className="journey__col-title mono">
              <Users size={16} strokeWidth={2} /> leadership
            </h3>
            <div className="jl">
              {leadership.map((l, i) => (
                <Reveal key={l.org} delay={i * 0.08} direction="left" className="jl__card">
                  <div className="jl__head">
                    <div>
                      <p className="jl__role">{l.role}</p>
                      <p className="jl__org mono">{l.org}</p>
                    </div>
                    <span className="jl__period mono">{l.period}</span>
                  </div>
                  <ul className="jl__points">
                    {l.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
