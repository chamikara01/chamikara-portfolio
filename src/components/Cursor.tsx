import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import "./Cursor.css";

/**
 * Custom "inspect" cursor: a precise center dot plus a lagging target ring,
 * echoing the crosshair a QA engineer uses to inspect elements. Any element
 * with a data-cursor attribute swaps the ring for a labelled state.
 * Only mounts on fine pointers; native cursor stays for touch / reduced motion.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 34, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 380, damping: 34, mass: 0.6 });

  useEffect(() => {
    const fine =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine) return;

    setEnabled(true);
    document.body.classList.add("cursor-live");

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      if (el) {
        setActive(true);
        setLabel(el.dataset.cursor || "");
      } else {
        setActive(false);
        setLabel("");
      }
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);

    return () => {
      document.body.classList.remove("cursor-live");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div className="cursor-dot" style={{ x, y }} aria-hidden />
      <motion.div
        className={`cursor-ring ${active ? "is-active" : ""} ${
          pressed ? "is-pressed" : ""
        } ${label ? "has-label" : ""}`}
        style={{ x: ringX, y: ringY }}
        aria-hidden
      >
        <span className="cursor-ring__tick cursor-ring__tick--t" />
        <span className="cursor-ring__tick cursor-ring__tick--r" />
        <span className="cursor-ring__tick cursor-ring__tick--b" />
        <span className="cursor-ring__tick cursor-ring__tick--l" />
        {label && <span className="cursor-ring__label mono">{label}</span>}
      </motion.div>
    </>
  );
}
