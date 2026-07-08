import { AnimatePresence } from "framer-motion";
import { lazy, Suspense, useEffect, useState } from "react";
import { Preloader } from "./components/Preloader";
import { Cursor } from "./components/Cursor";
import { SmoothScroll } from "./components/SmoothScroll";
import { ScrollProgress } from "./components/ui/ScrollProgress";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Testing101 } from "./components/Testing101";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Certifications } from "./components/Certifications";
import { Journey } from "./components/Journey";
import { Contact } from "./components/Contact";

// global 3D field is non-essential chrome: split it out and mount after load
const GlobalBackground = lazy(() =>
  import("./components/GlobalBackground").then((m) => ({ default: m.GlobalBackground }))
);

export default function App() {
  const [loading, setLoading] = useState(true);

  // lock scroll while the test suite runs, and start at the top
  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    if (!loading) window.scrollTo(0, 0);
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  return (
    <>
      <Cursor />
      <SmoothScroll />
      <ScrollProgress />

      <AnimatePresence>
        {loading && <Preloader key="pre" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <Suspense fallback={null}>
          <GlobalBackground />
        </Suspense>
      )}

      <Navbar />
      <main>
        <Hero ready={!loading} />
        <Testing101 />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Certifications />
        <Journey />
        <Contact />
      </main>
    </>
  );
}
