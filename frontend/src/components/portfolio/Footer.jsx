import { PROFILE } from "../../data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 px-6 md:px-12 py-10" data-testid="footer">
      <div className="mx-auto max-w-[1600px] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <span className="font-display font-black text-white tracking-tighter">
          {PROFILE.name}<span className="text-[var(--accent)]">.</span>
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
          © {year} — Designed &amp; built with intent
        </span>
        <button
          onClick={() => window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" })}
          data-testid="footer-top"
          data-cursor
          className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
