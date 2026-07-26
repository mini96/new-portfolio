import { PROFILE } from "../../data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="px-6 md:px-12 py-12"
      style={{ borderTop: "1px solid var(--border)" }}
      data-testid="footer"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div>
            <span className="font-grotesk font-black text-[var(--text-primary)] tracking-tighter">
              {PROFILE.name}
              <span style={{ color: "var(--accent)" }}>.</span>
            </span>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.25em] text-[var(--text-secondary)]">
              {PROFILE.location}
            </p>
          </div>

          <div className="md:text-center">
            <p className="font-serif italic text-sm text-[var(--text-secondary)]">
              Colophon — set in Fraunces, Unbounded &amp; JetBrains Mono.
            </p>
            <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.25em] text-[var(--text-secondary)]">
              © {year} — Designed &amp; built with intent
            </p>
          </div>

          <div className="md:text-right">
            <button
              onClick={() =>
                window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" })
              }
              data-testid="footer-top"
              data-cursor
              className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
            >
              <span className="link-underline">Back to top ↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
