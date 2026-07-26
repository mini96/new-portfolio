import { MARQUEE_ITEMS } from "../../data";

export default function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      className="relative py-5 overflow-hidden"
      style={{ backgroundColor: "var(--text-primary)", color: "var(--bg)" }}
      data-testid="marquee"
    >
      <div className="marquee-track">
        {items.concat(items).map((item, i) => (
          <span key={i} className="flex items-center shrink-0">
            <span className="font-mono text-xs md:text-sm uppercase tracking-[0.28em] px-8 opacity-90">
              {item}
            </span>
            <span style={{ color: "var(--accent)" }}>—</span>
          </span>
        ))}
      </div>
    </div>
  );
}
