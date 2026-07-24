import { MARQUEE_ITEMS } from "../../data";

export default function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      className="relative border-y border-white/10 py-6 overflow-hidden bg-[var(--surface)]"
      data-testid="marquee"
    >
      <div className="marquee-track">
        {items.concat(items).map((item, i) => (
          <span key={i} className="flex items-center shrink-0">
            <span className="font-mono text-sm uppercase tracking-[0.25em] text-[var(--text-secondary)] px-8">
              {item}
            </span>
            <span className="text-[var(--accent)]">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
