import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { lazy, Suspense, useRef } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { profile, testSuite } from "../data/content";
import { Magnetic } from "./ui/Magnetic";
import { SplitText } from "./ui/SplitText";
import "./Hero.css";

// three.js is heavy - split it into its own chunk so it never blocks first paint
const Scene3D = lazy(() =>
  import("./Scene3D").then((m) => ({ default: m.Scene3D }))
);

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.45 } },
};
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

export function Hero({ ready = true }: { ready?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  // Keep only one WebGL context alive at a time: drop the hero scene once the
  // hero leaves the viewport so the Testing 101 canvas has the GPU to itself.
  const heroInView = useInView(ref, { margin: "0px 0px -20% 0px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="top" className="hero" ref={ref}>
      <motion.div className="hero__bg" style={{ y: bgY }}>
        {heroInView && (
          <Suspense fallback={null}>
            <Scene3D />
          </Suspense>
        )}
      </motion.div>
      <div className="hero__vignette" aria-hidden />

      <motion.div className="container hero__grid" style={{ opacity: fade }}>
        <motion.div
          className="hero__copy"
          style={{ y: copyY }}
          variants={container}
          initial="hidden"
          animate={ready ? "show" : "hidden"}
        >
          <motion.div className="hero__eyebrow mono" variants={item}>
            <span className="hero__ping" />
            {profile.role} · {profile.location}
          </motion.div>

          <h1 className="hero__title">
            <span className="hero__line">
              <SplitText as="span" start={ready} stagger={0.06}>
                Chamikara
              </SplitText>
            </span>
            <span className="hero__line hero__line--accent">
              <SplitText as="span" start={ready} stagger={0.06}>
                Bandara
              </SplitText>
            </span>
          </h1>

          <motion.p className="hero__tagline" variants={item}>
            {profile.tagline}
          </motion.p>

          <motion.p className="hero__summary" variants={item}>
            {profile.summary}
          </motion.p>

          <motion.div className="hero__cta" variants={item}>
            <Magnetic>
              <a href="#projects" className="btn btn--primary" data-cursor="view work">
                See the work
                <ArrowUpRight size={17} strokeWidth={2.2} />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="btn btn--ghost" data-cursor="say hi">
                <Mail size={16} strokeWidth={2} />
                Get in touch
              </a>
            </Magnetic>
          </motion.div>

          <motion.div className="hero__assert mono" variants={item}>
            <span className="hero__assert-line">
              expect(<span className="hero__assert-k">software</span>).toBe(
              <span className="hero__assert-v">reliable</span>)
            </span>
            <span className="hero__assert-pass">✓ {testSuite.length} passed</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__portrait"
          style={{ y: portraitY }}
          initial={{ opacity: 0, scale: 0.92, filter: "blur(10px)" }}
          animate={ready ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
          transition={{ duration: 1.3, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="portrait">
            <div className="portrait__frame">
              <img src={profile.portrait} alt={profile.name} loading="eager" />
              <span className="portrait__scan" aria-hidden />
              <span className="portrait__grid" aria-hidden />
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.a href="#about" className="hero__scroll mono" style={{ opacity: fade }} data-cursor="scroll">
        <span className="hero__scroll-track">
          <span className="hero__scroll-thumb" />
        </span>
        scroll to run suite
      </motion.a>
    </section>
  );
}
