import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { brand } from "../data/content";
import { checkPath, logoViewBox, shieldPath } from "../data/logoPaths";
import { SplitText } from "./ui/SplitText";
import "./Testing101.css";

const Logo3D = lazy(() => import("./Logo3D").then((m) => ({ default: m.Logo3D })));

const drawVariants = {
  hidden: { pathLength: 0, fillOpacity: 0 },
  show: (i: number) => ({
    pathLength: 1,
    fillOpacity: 1,
    transition: {
      pathLength: { duration: 1, delay: 0.15 + i * 0.15, ease: [0.16, 1, 0.3, 1] },
      fillOpacity: { duration: 0.5, delay: 0.9 + i * 0.15 },
    },
  }),
};

/** The logo drawing itself in: shield + check stroke on, then fill (desktop 3D overlay). */
function DrawOverlay() {
  return (
    <motion.svg
      className="t101__draw"
      viewBox={logoViewBox}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.5 } }}
      aria-hidden
    >
      <motion.path d={shieldPath} fill="#2563EB" stroke="#2563EB" strokeWidth={6} variants={drawVariants} custom={0} initial="hidden" animate="show" />
      <motion.path d={checkPath} fill="#F8FAFC" stroke="#F8FAFC" strokeWidth={5} variants={drawVariants} custom={1} initial="hidden" animate="show" />
    </motion.svg>
  );
}

/**
 * Mobile-friendly animated logo: a lightweight 2D version that draws itself in,
 * then keeps a gentle float + pulsing glow so it clearly animates on phones
 * (no WebGL cost). Used on small screens where the full 3D scene is too heavy.
 */
function LogoDraw2D({ start }: { start: boolean }) {
  return (
    <motion.div
      className="t101__logo2d"
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    >
      <motion.span
        className="t101__logo2d-glow"
        aria-hidden
        animate={{ opacity: [0.45, 0.85, 0.45], scale: [0.92, 1.06, 0.92] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <svg className="t101__logo2d-svg" viewBox={logoViewBox} aria-label="Testing 101 logo">
        <motion.path d={shieldPath} fill="#2563EB" stroke="#2563EB" strokeWidth={6} variants={drawVariants} custom={0} initial="hidden" animate={start ? "show" : "hidden"} />
        <motion.path d={checkPath} fill="#F8FAFC" stroke="#F8FAFC" strokeWidth={5} variants={drawVariants} custom={1} initial="hidden" animate={start ? "show" : "hidden"} />
      </svg>
    </motion.div>
  );
}

export function Testing101() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  // small screen (heavy 3D too costly) is separate from the user's motion preference
  const [isMobile, setIsMobile] = useState(true);
  const [drawing, setDrawing] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 820px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const use3D = !isMobile && !reduce; // full WebGL logo scene (desktop, motion on)
  const useAnimated2D = isMobile && !reduce; // lightweight animated logo (phones, motion on)

  // hide the draw-on overlay once the logo has assembled, revealing the 3D scene
  useEffect(() => {
    if (!inView || !use3D) return;
    const t = setTimeout(() => setDrawing(false), 2000);
    return () => clearTimeout(t);
  }, [inView, use3D]);

  // scroll behaviour: the stage eases back and parks as the section exits
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const stageScale = useTransform(scrollYProgress, [0.15, 0.5, 0.85], [0.92, 1, 0.9]);
  const stageY = useTransform(scrollYProgress, [0.5, 1], ["0%", "-12%"]);
  const stageOpacity = useTransform(scrollYProgress, [0.6, 1], [1, 0.35]);

  return (
    <section id="testing101" className="section t101" ref={ref}>
      <div className="container t101__inner">
        <motion.p
          className="t101__eyebrow mono"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="t101__eyebrow-dot" /> the brand
        </motion.p>

        <motion.div
          ref={stageRef}
          className="t101__stage"
          style={reduce ? undefined : { scale: stageScale, y: stageY, opacity: stageOpacity }}
        >
          <div className="t101__glow" aria-hidden />

          {use3D ? (
            inView && (
              <>
                <Suspense fallback={null}>
                  <Logo3D />
                </Suspense>
                <AnimatePresence>{drawing && <DrawOverlay />}</AnimatePresence>
              </>
            )
          ) : useAnimated2D ? (
            <LogoDraw2D start={inView} />
          ) : (
            /* reduced-motion: static, no animation */
            <motion.img
              src={brand.logo}
              alt={`${brand.name} logo`}
              className="t101__static"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            />
          )}
        </motion.div>

        <motion.div
          className="t101__meta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <SplitText as="h2" className="t101__name" stagger={0.06}>
            Testing<span className="t101__name-accent"> 101</span>
          </SplitText>
          <p className="t101__tagline">{brand.tagline}</p>
          <ul className="t101__strands">
            {brand.strands.map((s) => (
              <li key={s} className="t101__strand mono">
                {s}
              </li>
            ))}
          </ul>
          <a className="btn btn--primary t101__cta" href={brand.href} target="_blank" rel="noreferrer" data-cursor="follow">
            {brand.cta}
            <ArrowUpRight size={17} strokeWidth={2.2} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
