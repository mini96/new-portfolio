import { useEffect, useMemo, useState } from "react";
import Lenis from "lenis";
import { Toaster } from "sonner";
import "@/App.css";

import Preloader from "@/components/portfolio/Preloader";
import PreloaderEditorial from "@/components/portfolio/PreloaderEditorial";
import Cursor from "@/components/portfolio/Cursor";
import Nav from "@/components/portfolio/Nav";
import Hero from "@/components/portfolio/Hero";
import Manifesto from "@/components/portfolio/Manifesto";
import Marquee from "@/components/portfolio/Marquee";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
import Experience from "@/components/portfolio/Experience";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";

function App() {
  const [loaded, setLoaded] = useState(false);

  // Loading page variant: default = dark neon ("A"), ?theme=b = light editorial ("B")
  const variant = useMemo(() => {
    try {
      const t = new URLSearchParams(window.location.search).get("theme");
      return t ? t.toLowerCase() : "a";
    } catch {
      return "a";
    }
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    window.__lenis = lenis;

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.__lenis = null;
    };
  }, [loaded]);

  return (
    <div className="App bg-[var(--bg)] text-white min-h-screen selection:bg-[var(--accent)]" data-testid="portfolio-app">
      {variant === "b" ? (
        <PreloaderEditorial onDone={() => setLoaded(true)} />
      ) : (
        <Preloader onDone={() => setLoaded(true)} />
      )}
      <div className="noise-overlay" />
      <Cursor />
      {loaded && (
        <>
          <Nav />
          <main>
            <Hero />
            <Manifesto />
            <Marquee />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
          </main>
          <Footer />
        </>
      )}
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#0f0f11",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#fff",
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "12px",
          },
        }}
      />
    </div>
  );
}

export default App;
