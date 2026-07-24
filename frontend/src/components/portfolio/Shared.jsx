import { motion } from "framer-motion";

// Reusable numbered chapter heading
export function ChapterHeading({ number, title, testid }) {
  return (
    <div className="flex items-baseline gap-6 mb-16 md:mb-24" data-testid={testid}>
      <span className="font-mono text-sm text-[var(--accent)]">[{number}]</span>
      <h2 className="font-display font-bold uppercase tracking-tight text-4xl sm:text-5xl lg:text-6xl text-white">
        {title}
      </h2>
    </div>
  );
}

// Reusable scroll reveal wrapper
export function Reveal({ children, delay = 0, y = 40, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
