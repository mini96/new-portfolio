import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROFILE } from "../../data";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { label: "About", id: "about", n: "01" },
  { label: "Skills", id: "skills", n: "02" },
  { label: "Work", id: "work", n: "03" },
  { label: "Experience", id: "experience", n: "04" },
  { label: "Contact", id: "contact", n: "05" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -80 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 transition-colors duration-500"
      style={{
        backgroundColor: scrolled ? "color-mix(in srgb, var(--bg) 88%, transparent)" : "transparent",
        backdropFilter: scrolled ? "blur(18px)" : "none",
        borderBottom: `1px solid ${scrolled ? "var(--border)" : "transparent"}`,
      }}
      data-testid="main-nav"
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-12 h-20 flex items-center justify-between gap-4">
        <button
          onClick={() => go("hero")}
          data-testid="nav-logo"
          className="flex items-baseline gap-3 group"
        >
          <span className="font-grotesk font-black text-lg tracking-tighter text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
            M.A<span className="text-[var(--accent)]">/</span>
          </span>
          <span className="hidden lg:block font-mono text-[9px] uppercase tracking-[0.3em] text-[var(--text-secondary)]">
            Issue N° 01
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              data-testid={`nav-${l.id}`}
              className="group flex items-baseline gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <span className="text-[9px] text-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity">
                {l.n}
              </span>
              <span className="link-underline">{l.label}</span>
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3 md:gap-4">
          <ThemeToggle />

          <button
            onClick={() => go("contact")}
            data-testid="nav-cta"
            className="hidden md:inline-flex items-center font-mono text-xs uppercase tracking-[0.2em] px-5 py-2.5 transition-colors duration-300"
            style={{ backgroundColor: "var(--accent)", color: "var(--on-accent)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--text-primary)";
              e.currentTarget.style.color = "var(--bg)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "var(--accent)";
              e.currentTarget.style.color = "var(--on-accent)";
            }}
          >
            Let&apos;s talk
          </button>

          <button
            onClick={() => setOpen((v) => !v)}
            data-testid="nav-mobile-toggle"
            className="md:hidden font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-primary)]"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden"
            style={{
              backgroundColor: "var(--bg)",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <div className="px-6 py-6 flex flex-col">
              {LINKS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => go(l.id)}
                  data-testid={`nav-mobile-${l.id}`}
                  className="flex items-baseline gap-4 text-left py-4"
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  <span className="font-mono text-[10px] text-[var(--accent)]">{l.n}</span>
                  <span className="font-display text-2xl text-[var(--text-primary)]">{l.label}</span>
                </button>
              ))}
              <span className="font-mono text-xs text-[var(--text-secondary)] pt-5">{PROFILE.email}</span>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
