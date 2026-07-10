import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  Children,
  createElement,
  Fragment,
  isValidElement,
  type ElementType,
  type ReactNode,
} from "react";
import "./SplitText.css";

type Unit =
  | { space: true }
  | { br: true }
  | { word: string; wrap?: { type: ElementType; className?: string } };

/**
 * Walk children into a flat list of word units, preserving inline wrappers
 * like <em> so accent styling survives the split. No text is altered.
 */
function collect(
  node: ReactNode,
  acc: Unit[],
  wrap?: { type: ElementType; className?: string }
) {
  if (node === null || node === undefined || node === false || node === true) return;
  if (typeof node === "string" || typeof node === "number") {
    String(node)
      .split(/(\s+)/)
      .forEach((tok) => {
        if (tok === "") return;
        if (tok.trim() === "") acc.push({ space: true });
        else acc.push({ word: tok, wrap });
      });
    return;
  }
  if (Array.isArray(node)) {
    node.forEach((n) => collect(n, acc, wrap));
    return;
  }
  if (isValidElement(node)) {
    if (node.type === "br") {
      acc.push({ br: true });
      return;
    }
    const props = node.props as { className?: string; children?: ReactNode };
    // Fragments carry no styling and can't take props - pass through the
    // current wrapper untouched (avoids `className` on React.Fragment).
    if (node.type === Fragment) {
      collect(props.children, acc, wrap);
      return;
    }
    collect(props.children, acc, { type: node.type as ElementType, className: props.className });
    return;
  }
}

const parent: Variants = {
  hidden: {},
  show: (stagger: number) => ({
    transition: { staggerChildren: stagger, delayChildren: 0.05 },
  }),
};
const child: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

/**
 * Cinematic split-text reveal: each word rises out of a clipping mask with a
 * staggered offset on scroll-in. Renders plain, unanimated text under
 * prefers-reduced-motion. Content is never modified, only wrapped.
 */
export function SplitText({
  children,
  as = "span",
  className = "",
  stagger = 0.045,
  amount = 0.6,
  once = true,
  start,
}: {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  stagger?: number;
  amount?: number;
  once?: boolean;
  /** When provided, drives the reveal directly (for post-loader intros)
   *  instead of triggering on scroll into view. */
  start?: boolean;
}) {
  const reduce = useReducedMotion();
  const Tag = as;

  if (reduce) {
    return <Tag className={`splt ${className}`}>{children}</Tag>;
  }

  const units: Unit[] = [];
  Children.toArray(children).forEach((c) => collect(c, units));

  const MotionTag = motion[as] as typeof motion.span;
  const controlled = typeof start === "boolean";

  return (
    <MotionTag
      className={`splt ${className}`}
      variants={parent}
      custom={stagger}
      initial="hidden"
      {...(controlled
        ? { animate: start ? "show" : "hidden" }
        : { whileInView: "show", viewport: { once, amount } })}
    >
      {units.map((u, i) =>
        "br" in u ? (
          <br key={i} />
        ) : "space" in u ? (
          <span key={i} className="splt__sp">
            {" "}
          </span>
        ) : (
          <span key={i} className="splt__w">
            <motion.span className="splt__i" variants={child}>
              {u.wrap
                ? createElement(u.wrap.type, { className: u.wrap.className }, u.word)
                : u.word}
            </motion.span>
          </span>
        )
      )}
    </MotionTag>
  );
}
