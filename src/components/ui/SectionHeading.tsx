import { Reveal } from "./Reveal";
import { SplitText } from "./SplitText";
import "./SectionHeading.css";

/**
 * Shared section header. The eyebrow reads like a test-suite path
 * (describe("skills")) to keep the QA metaphor consistent across the page.
 */
export function SectionHeading({
  index,
  suite,
  title,
  lead,
  align = "left",
}: {
  index: string;
  suite: string;
  title: React.ReactNode;
  lead?: string;
  align?: "left" | "center";
}) {
  return (
    <header className={`sh sh--${align}`}>
      <Reveal>
        <div className="sh__eyebrow mono">
          <span className="sh__idx">{index}</span>
          <span className="sh__describe">
            describe(<b>"{suite}"</b>)
          </span>
        </div>
      </Reveal>
      <SplitText as="h2" className="sh__title" stagger={0.05}>
        {title}
      </SplitText>
      {lead && (
        <Reveal delay={0.14}>
          <p className="sh__lead">{lead}</p>
        </Reveal>
      )}
    </header>
  );
}
