import { useEffect, useState } from "react";
import Lenis from "lenis";
import { Toaster } from "sonner";
import "@/App.css";

import { ThemeProvider, useTheme } from "@/theme";
import Preloader from "@/components/portfolio/Preloader";
import PreloaderEditorial from "@/components/portfolio/PreloaderEditorial";
import Cursor from "@/components/portfolio/Cursor";
import Nav from "@/components/portfolio/Nav";
import Hero from "@/components/portfolio/Hero";
import HeroEditorial from "@/components/portfolio/HeroEditorial";
import Manifesto from "@/components/portfolio/Manifesto";
import Marquee from "@/components/portfolio/Marquee";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
import Experience from "@/components/portfolio/Experience";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";

function Site() {
  const { theme } = useTheme();
  const [loaded, setLoaded] = useState(false);
  const editorial = theme === "editorial";
  // the loading page belongs to the theme the visitor ARRIVED with; toggling
  // themes later must never replay it
  const [bootTheme] = useState(theme);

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
    <div
      className="App min-h-screen"
      style={{ backgroundColor: "var(--bg)", color: "var(--text-primary)" }}
      data-testid="portfolio-app"
    >
      {bootTheme === "editorial" ? (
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
            {editorial ? <HeroEditorial /> : <Hero />}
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
        theme={editorial ? "light" : "dark"}
        position="bottom-right"
        toastOptions={{
          style: {
            background: "var(--surface)",
            border: "1px solid var(--border-strong)",
            color: "var(--text-primary)",
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "12px",
            borderRadius: 0,
          },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Site />
    </ThemeProvider>
  );
}
