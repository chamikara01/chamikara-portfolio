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

/** The logo drawing itself in: shield + check stroke on, then fill. */
function DrawOverlay() {
  const draw = {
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
  return (
    <motion.svg
      className="t101__draw"
      viewBox={logoViewBox}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.5 } }}
      aria-hidden
    >
      <motion.path
        d={shieldPath}
        fill="#2563EB"
        stroke="#2563EB"
        strokeWidth={6}
        variants={draw}
        custom={0}
        initial="hidden"
        animate="show"
      />
      <motion.path
        d={checkPath}
        fill="#F8FAFC"
        stroke="#F8FAFC"
        strokeWidth={5}
        variants={draw}
        custom={1}
        initial="hidden"
        animate="show"
      />
    </motion.svg>
  );
}

export function Testing101() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  const [lite, setLite] = useState(true);
  const [drawing, setDrawing] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 820px)");
    setLite(mq.matches || !!reduce);
  }, [reduce]);

  // hide the draw-on overlay once the logo has assembled, revealing the 3D scene
  useEffect(() => {
    if (!inView || lite) return;
    const t = setTimeout(() => setDrawing(false), 2000);
    return () => clearTimeout(t);
  }, [inView, lite]);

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

          {lite ? (
            <motion.img
              src={brand.logo}
              alt={`${brand.name} logo`}
              className="t101__static"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
          ) : (
            inView && (
              <>
                <Suspense fallback={null}>
                  <Logo3D />
                </Suspense>
                <AnimatePresence>{drawing && <DrawOverlay />}</AnimatePresence>
              </>
            )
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
          <a className="btn btn--primary t101__cta" href={brand.href} target="_blank" rel="noreferrer" data-cursor="follow">
            {brand.cta}
            <ArrowUpRight size={17} strokeWidth={2.2} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
