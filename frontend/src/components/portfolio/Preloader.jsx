import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "../../data";

const EASE = [0.16, 1, 0.3, 1];
const PANELS = 5;

/* Letter-by-letter elegant blur-in reveal */
function BlurText({ text, delay = 0, stagger = 0.05, duration = 1, className = "" }) {
  return (
    <span className={`inline-flex ${className}`} aria-label={text}>
      {text.split("").map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          initial={{ opacity: 0, y: 26, filter: "blur(16px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration, delay: delay + i * stagger, ease: EASE }}
          className="inline-block"
          style={{ willChange: "transform, filter, opacity" }}
        >
          {ch === " " ? "\u00a0" : ch}
        </motion.span>
      ))}
    </span>
  );
}

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState("intro"); // intro -> exit
  const [visible, setVisible] = useState(true);
  const doneRef = useRef(false);
  const onDoneRef = useRef(onDone);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisible(false);
      onDoneRef.current?.();
      return;
    }

    document.body.style.overflow = "hidden";

    let rafId;
    let startTs = null;
    const DURATION = 1500; // ms to reach 100
    const timers = [];

    const tick = (ts) => {
      if (startTs === null) startTs = ts;
      const t = Math.min(1, (ts - startTs) / DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else if (!doneRef.current) {
        doneRef.current = true;
        timers.push(
          setTimeout(() => {
            setPhase("exit");
            document.body.style.overflow = "";
            // reveal the hero underneath while the shutter opens
            timers.push(setTimeout(() => onDoneRef.current?.(), 120));
            timers.push(setTimeout(() => setVisible(false), 1250));
          }, 260)
        );
      }
    };

    const startDelay = setTimeout(() => {
      rafId = requestAnimationFrame(tick);
    }, 380);

    return () => {
      clearTimeout(startDelay);
      timers.forEach(clearTimeout);
      cancelAnimationFrame(rafId);
      document.body.style.overflow = "";
    };
  }, []);

  if (!visible) return null;
  const exiting = phase === "exit";

  return (
    <div
      className={`fixed inset-0 z-[300] overflow-hidden ${exiting ? "pointer-events-none" : ""}`}
      data-testid="preloader"
    >
      {/* ---------- shutter panels (the actual background that lifts away) ---------- */}
      <div className="absolute inset-0 flex">
        {Array.from({ length: PANELS }).map((_, i) => (
          <motion.div
            key={i}
            className="relative h-full flex-1 bg-[var(--bg)]"
            initial={{ y: 0 }}
            animate={exiting ? { y: "-101%" } : { y: 0 }}
            transition={{ duration: 0.95, delay: exiting ? i * 0.075 : 0, ease: [0.76, 0, 0.24, 1] }}
          >
            <span className="absolute inset-y-0 right-0 w-px bg-white/[0.04]" />
          </motion.div>
        ))}
      </div>

      {/* ---------- ambient layers ---------- */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={exiting ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        {/* drifting grid */}
        <div className="absolute inset-0 pl-grid" />

        {/* aurora glows */}
        <motion.div
          className="absolute -top-32 left-[8%] h-[46vw] w-[46vw] rounded-full bg-[var(--accent)]/[0.10] blur-[120px]"
          animate={{ x: [0, 70, 0], y: [0, 50, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-18%] right-[4%] h-[40vw] w-[40vw] rounded-full bg-indigo-500/[0.12] blur-[130px]"
          animate={{ x: [0, -60, 0], y: [0, -40, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* scanline sweep */}
        <motion.div
          className="absolute left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[var(--accent)]/60 to-transparent"
          initial={{ top: "-2%", opacity: 0 }}
          animate={{ top: ["-2%", "102%"], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
        />

        {/* vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,#050505_88%)]" />
      </motion.div>

      {/* ---------- content ---------- */}
      <motion.div
        className="relative z-10 h-full w-full flex flex-col justify-between px-6 md:px-12 py-10"
        animate={
          exiting
            ? { opacity: 0, scale: 1.07, filter: "blur(14px)" }
            : { opacity: 1, scale: 1, filter: "blur(0px)" }
        }
        transition={{ duration: 0.65, ease: EASE }}
      >
        {/* top meta */}
        <div className="flex items-start justify-between pt-6">
          <div className="flex items-center gap-4">
            <motion.span
              className="h-px bg-[var(--accent)]"
              initial={{ width: 0 }}
              animate={{ width: 48 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
            />
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] text-[var(--text-secondary)]"
            >
              Portfolio · {new Date().getFullYear()}
            </motion.span>
          </div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="hidden md:block font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--text-secondary)]"
          >
            {PROFILE.location}
          </motion.span>
        </div>

        {/* NAME — the centerpiece */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="relative">
            {/* corner brackets */}
            <motion.span
              className="absolute -left-2 -top-6 h-8 w-8 border-l border-t border-[var(--accent)]/50"
              initial={{ opacity: 0, x: -12, y: -12 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: EASE }}
            />
            <motion.span
              className="absolute -right-2 -bottom-6 h-8 w-8 border-r border-b border-[var(--accent)]/50"
              initial={{ opacity: 0, x: 12, y: 12 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: EASE }}
            />

            <h1 className="font-display font-black uppercase leading-[0.88] tracking-tighter text-white">
              <span className="block text-[16vw] md:text-[11vw] lg:text-[9vw] pl-name-glow" data-testid="preloader-name">
                <BlurText text={PROFILE.firstName} delay={0.2} stagger={0.06} />
              </span>
              <span className="block text-[9vw] md:text-[6vw] lg:text-[5vw] text-transparent [-webkit-text-stroke:1.2px_rgba(255,255,255,0.55)]">
                <BlurText text="Gedion" delay={0.6} stagger={0.05} />
                <span className="inline-block w-[2vw]" />
                <BlurText text="Asfaw" delay={0.78} stagger={0.05} />
              </span>
            </h1>

            {/* shimmer sweep over the name */}
            <motion.div
              className="pointer-events-none absolute inset-0 pl-shine"
              initial={{ x: "-120%", opacity: 0 }}
              animate={{ x: "120%", opacity: [0, 1, 0] }}
              transition={{ duration: 1.6, delay: 0.9, ease: "easeInOut" }}
            />
          </div>

          <motion.div
            className="mt-8 flex items-center gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05, ease: EASE }}
          >
            <span className="h-px w-8 bg-[var(--accent)]/70" />
            <p className="font-body text-sm md:text-base text-[var(--text-secondary)]">
              In God we trust — <span className="text-[var(--accent)]">all others must bring data.</span>
            </p>
          </motion.div>
        </div>

        {/* bottom counter */}
        <div className="flex items-end justify-between">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col gap-2"
          >
            <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] text-[var(--text-secondary)]">
              Loading experience
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--accent)]/80">
              {count < 40 ? "Booting systems" : count < 80 ? "Streaming assets" : "Almost there"}
            </span>
          </motion.div>

          <motion.span
            className="font-display font-black text-white leading-none tracking-tighter text-[16vw] md:text-[9vw] pl-count-glow"
            initial={{ opacity: 0, filter: "blur(18px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
            data-testid="preloader-count"
          >
            {String(count).padStart(3, "0")}
          </motion.span>
        </div>

        {/* progress bar */}
        <div className="absolute bottom-0 left-0 h-[2px] w-full bg-white/[0.06]">
          <motion.div
            className="relative h-full bg-[var(--accent)]"
            style={{ boxShadow: "0 0 18px rgba(0,240,255,0.8)" }}
            animate={{ width: `${count}%` }}
            transition={{ ease: "linear", duration: 0.12 }}
          >
            <span className="absolute right-0 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-white shadow-[0_0_14px_rgba(0,240,255,1)]" />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
