import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

/* Numbered editorial chapter heading: rule + N° + serif title */
export function ChapterHeading({ number, title, kicker, testid }) {
  return (
    <div className="mb-14 md:mb-20" data-testid={testid}>
      <div className="flex items-center gap-5">
        <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] text-[var(--accent)]">
          N° {number}
        </span>
        <span className="h-px flex-1" style={{ backgroundColor: "var(--border)" }} />
        {kicker ? (
          <span className="hidden sm:block font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--text-secondary)]">
            {kicker}
          </span>
        ) : null}
      </div>

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.9, ease: EASE }}
        className="mt-6 font-display font-black uppercase tracking-tight text-[13vw] sm:text-6xl lg:text-7xl leading-[0.9] text-[var(--text-primary)]"
      >
        {title}
      </motion.h2>
    </div>
  );
}

/* Reusable scroll reveal wrapper */
export function Reveal({ children, delay = 0, y = 40, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Horizontal clip-wipe text reveal (the editorial signature move) */
export function Wipe({ children, delay = 0, duration = 1.05, className = "", inView = false }) {
  const anim = { clipPath: "inset(0 0% 0 0)", x: 0 };
  return (
    <span className="inline-block overflow-hidden">
      <motion.span
        className={`inline-block ${className}`}
        initial={{ clipPath: "inset(0 101% 0 0)", x: -14 }}
        {...(inView
          ? { whileInView: anim, viewport: { once: true, margin: "-60px" } }
          : { animate: anim })}
        transition={{ duration, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* Photographic plate with FIG caption */
export function Plate({
  src,
  alt = "",
  fig,
  tag,
  className = "",
  imgClassName = "",
  style,
  delay = 0,
  testid,
}) {
  return (
    <motion.figure
      className={`plate flex flex-col ${className}`}
      style={style}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1, delay, ease: EASE }}
      data-testid={testid}
    >
      <motion.div
        className="relative flex-1 overflow-hidden"
        style={{ backgroundColor: "var(--surface)" }}
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        whileInView={{ clipPath: "inset(0% 0 0 0)" }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.15, delay: delay + 0.05, ease: EASE }}
      >
        <img src={src} alt={alt || tag || ""} loading="lazy" className={`h-full w-full object-cover ${imgClassName}`} />
        <span
          className="pointer-events-none absolute inset-0"
          style={{ boxShadow: "inset 0 0 0 1px var(--border)" }}
        />
      </motion.div>
      {(fig || tag) && (
        <figcaption className="mt-2 flex items-center justify-between font-mono text-[8px] md:text-[9px] uppercase tracking-[0.2em]">
          <span className="text-[var(--text-secondary)]">{fig}</span>
          <span className="text-[var(--text-primary)]">{tag}</span>
        </figcaption>
      )}
    </motion.figure>
  );
}
