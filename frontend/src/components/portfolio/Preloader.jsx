import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROFILE } from "../../data";

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setGone(true);
      onDone?.();
      return;
    }
    let current = 0;
    const tick = () => {
      // ease-out: bigger jumps early, slower near 100
      const step = Math.max(1, Math.round((100 - current) / 12));
      current = Math.min(100, current + step);
      setCount(current);
      if (current < 100) {
        setTimeout(tick, 40 + Math.random() * 45);
      } else {
        setTimeout(() => {
          setGone(true);
          setTimeout(() => onDone?.(), 900);
        }, 450);
      }
    };
    const start = setTimeout(tick, 250);
    return () => clearTimeout(start);
  }, [onDone]);

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          className="fixed inset-0 z-[300] bg-[var(--bg)] flex flex-col justify-between px-6 md:px-12 py-10"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          data-testid="preloader"
        >
          <div className="flex items-center gap-4 pt-8">
            <span className="h-px w-12 bg-[var(--accent)]" />
            <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] text-[var(--text-secondary)]">
              {PROFILE.name}
            </span>
          </div>

          <div className="flex-1 flex items-center">
            <p className="font-display text-2xl sm:text-4xl md:text-5xl leading-[1.1] tracking-tight text-white max-w-4xl">
              In God we trust —{" "}
              <span className="text-[var(--accent)]">all others must bring data.</span>
            </p>
          </div>

          <div className="flex items-end justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--text-secondary)]">
              Loading experience
            </span>
            <span
              className="font-display font-black text-white leading-none tracking-tighter text-[18vw] md:text-[10vw]"
              data-testid="preloader-count"
            >
              {String(count).padStart(3, "0")}
            </span>
          </div>

          <motion.div
            className="absolute bottom-0 left-0 h-[2px] bg-[var(--accent)]"
            initial={{ width: "0%" }}
            animate={{ width: `${count}%` }}
            transition={{ ease: "linear", duration: 0.1 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
