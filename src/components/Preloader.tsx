import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Check } from "lucide-react";
import { testSuite } from "../data/content";
import "./Preloader.css";

/**
 * The signature moment: on load, the site "runs Chamikara's test suite."
 * Each spec prints a blue check, the summary reports all passing, and the
 * overlay wipes away to reveal the page. Under reduced motion it resolves
 * near-instantly with no theatrics.
 */
export function Preloader({ onComplete }: { onComplete: () => void }) {
  const reduce = useReducedMotion();
  const total = testSuite.length;
  const [revealed, setRevealed] = useState(0);
  const [done, setDone] = useState(false);

  const totalMs = useMemo(
    () => testSuite.reduce((s, t) => s + t.ms, 0),
    []
  );

  useEffect(() => {
    if (reduce) {
      setRevealed(total);
      setDone(true);
      const t = setTimeout(onComplete, 450);
      return () => clearTimeout(t);
    }

    const timers: number[] = [];
    // keep the whole intro under ~3s no matter how long the suite grows
    const lineGap = 190;
    const intro = 460;

    for (let i = 1; i <= total; i++) {
      timers.push(window.setTimeout(() => setRevealed(i), intro + i * lineGap));
    }
    const endAt = intro + total * lineGap;
    timers.push(window.setTimeout(() => setDone(true), endAt + 260));
    timers.push(window.setTimeout(onComplete, endAt + 1250));

    return () => timers.forEach(clearTimeout);
  }, [reduce, total, onComplete]);

  const pct = Math.round((revealed / total) * 100);

  return (
    <motion.div
      className="pre"
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{
        clipPath: "inset(0 0 100% 0)",
        transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
      }}
    >
      <div className="pre__scan" aria-hidden />
      <div className="pre__win" role="status" aria-live="polite">
        <div className="pre__bar">
          <span className="pre__dot pre__dot--r" />
          <span className="pre__dot pre__dot--a" />
          <span className="pre__dot pre__dot--g" />
          <span className="pre__file mono">chamikara.spec.ts</span>
          <span className="pre__pct mono">{pct}%</span>
        </div>

        <div className="pre__body mono">
          <p className="pre__cmd">
            <span className="pre__prompt">$</span> npx playwright test
          </p>
          <p className="pre__meta">
            Running {total} tests using 1 worker
          </p>

          <ul className="pre__list">
            <AnimatePresence>
              {testSuite.slice(0, revealed).map((t) => (
                <motion.li
                  key={t.file}
                  className="pre__line"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.span
                    className="pre__check"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 600, damping: 18 }}
                  >
                    <Check size={13} strokeWidth={3} />
                  </motion.span>
                  <span className="pre__spec">qa/{t.file}</span>
                  <span className="pre__desc">- {t.name}</span>
                  <span className="pre__ms">({t.ms}ms)</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <div className="pre__track">
            <motion.div
              className="pre__fill"
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <AnimatePresence>
            {done && (
              <motion.p
                className="pre__summary"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <b>{total} passed</b> ({totalMs}ms) · coverage 100% -
                <span className="pre__ready"> ready for production ✓</span>
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
