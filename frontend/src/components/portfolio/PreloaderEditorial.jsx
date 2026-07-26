import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "../../data";

/* =========================================================================
   VARIANT B — "EDITORIAL / PRESS" LOADING PAGE
   Light inverted theme: warm off-white paper, ink black type, one vermilion
   accent, real black & white photography. Completely different structure and
   exit from the dark cyan variant (?theme=b to view).
   ========================================================================= */

const CREAM = "#F4F1EA";
const PAPER = "#EAE6DC";
const INK = "#111111";
const ACCENT = "#E1462B";
const EASE = [0.16, 1, 0.3, 1];

const PLATES = [
  {
    src: "https://images.unsplash.com/photo-1520529890308-f503006340b4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTB8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwYXJjaGl0ZWN0dXJlfGVufDB8fHxibGFja19hbmRfd2hpdGV8MTc4NTA0ODQ2NHww&ixlib=rb-4.1.0&q=85",
    fig: "Fig. 01",
    tag: "Systems",
  },
  {
    src: "https://images.unsplash.com/photo-1654780345432-79b8bf62def8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHw0fHx3b3Jrc3BhY2UlMjBkZXNrfGVufDB8fHxibGFja19hbmRfd2hpdGV8MTc4NTA0ODQ2M3ww&ixlib=rb-4.1.0&q=85",
    fig: "Fig. 02",
    tag: "Craft",
  },
  {
    src: "https://images.unsplash.com/photo-1527576539890-dfa815648363?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTB8MHwxfHNlYXJjaHwzfHxtaW5pbWFsJTIwYXJjaGl0ZWN0dXJlfGVufDB8fHxibGFja19hbmRfd2hpdGV8MTc4NTA0ODQ2NHww&ixlib=rb-4.1.0&q=85",
    fig: "Fig. 03",
    tag: "Structure",
  },
  {
    src: "https://images.unsplash.com/photo-1521811628991-7a3ea581f7d1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwyfHxsaWdodCUyMHNoYWRvd3xlbnwwfHx8YmxhY2tfYW5kX3doaXRlfDE3ODUwNDg0NjN8MA&ixlib=rb-4.1.0&q=85",
    fig: "Fig. 04",
    tag: "Clarity",
  },
  {
    src: "https://images.unsplash.com/photo-1530177150700-84cd9a3b059b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHwxfHxsaWdodCUyMHNoYWRvd3xlbnwwfHx8YmxhY2tfYW5kX3doaXRlfDE3ODUwNDg0NjN8MA&ixlib=rb-4.1.0&q=85",
    fig: "Fig. 05",
    tag: "Data",
  },
];

/* horizontal clip wipe — deliberately different from variant A's blur-in */
function WipeWord({ text, delay = 0, duration = 1.05, className = "", style }) {
  return (
    <span className="inline-block overflow-hidden">
      <motion.span
        className={`inline-block ${className}`}
        style={style}
        initial={{ clipPath: "inset(0 101% 0 0)", x: -14 }}
        animate={{ clipPath: "inset(0 0% 0 0)", x: 0 }}
        transition={{ duration, delay, ease: EASE }}
      >
        {text}
      </motion.span>
    </span>
  );
}

export default function PreloaderEditorial({ onDone }) {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState("intro");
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
    PLATES.forEach((p) => {
      const img = new Image();
      img.src = p.src;
    });

    let rafId;
    let startTs = null;
    const DURATION = 1600;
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
            timers.push(setTimeout(() => onDoneRef.current?.(), 150));
            timers.push(setTimeout(() => setVisible(false), 1350));
          }, 280)
        );
      }
    };

    const startDelay = setTimeout(() => {
      rafId = requestAnimationFrame(tick);
    }, 340);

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
      {/* ---------- paper: two halves that split apart on exit ---------- */}
      <motion.div
        className="absolute inset-x-0 top-0 h-1/2"
        style={{ backgroundColor: CREAM }}
        animate={exiting ? { y: "-100.5%" } : { y: 0 }}
        transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2"
        style={{ backgroundColor: CREAM }}
        animate={exiting ? { y: "100.5%" } : { y: 0 }}
        transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
      />
      {/* accent seam that flashes as the paper splits */}
      <motion.div
        className="absolute left-0 top-1/2 h-[2px] w-full origin-center"
        style={{ backgroundColor: ACCENT }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={exiting ? { scaleX: 1, opacity: [0, 1, 0] } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: 0.9, ease: EASE }}
      />

      {/* ---------- content ---------- */}
      <motion.div
        className="relative z-10 h-full w-full"
        style={{ color: INK }}
        animate={exiting ? { opacity: 0, y: -26, filter: "blur(6px)" } : { opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        {/* printed page frame */}
        <div className="absolute inset-4 md:inset-6 border" style={{ borderColor: "rgba(17,17,17,0.14)" }} />

        <div className="relative h-full w-full flex flex-col px-8 md:px-14 py-9 md:py-12">
          {/* ---------- masthead ---------- */}
          <div
            className="flex items-center justify-between pb-4 border-b"
            style={{ borderColor: "rgba(17,17,17,0.18)" }}
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.35em]"
            >
              The {PROFILE.shortName} Press — Issue N° 01
            </motion.span>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden md:flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em]"
            >
              <span style={{ color: ACCENT }}>■</span>
              {PROFILE.location}
            </motion.span>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.35em]"
            >
              {new Date().getFullYear()}
            </motion.span>
          </div>

          {/* ---------- headline ---------- */}
          <div className="pt-6 md:pt-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h1
              className="font-grotesk font-black uppercase leading-[0.82] tracking-tighter"
              data-testid="preloader-name"
            >
              <span className="block text-[15vw] md:text-[9.5vw] lg:text-[8vw]">
                <WipeWord text={PROFILE.firstName} delay={0.25} />
              </span>
              <span className="mt-1 flex flex-wrap items-baseline gap-x-4">
                <span className="block text-[7vw] md:text-[4vw] lg:text-[3.4vw]" style={{ color: ACCENT }}>
                  <WipeWord text="Gedion" delay={0.55} duration={0.9} />
                </span>
                <span className="block text-[7vw] md:text-[4vw] lg:text-[3.4vw]">
                  <WipeWord text="Asfaw" delay={0.7} duration={0.9} />
                </span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.85, ease: EASE }}
              className="max-w-xs font-serif italic text-[14px] md:text-[15px] leading-relaxed"
              style={{ color: "rgba(17,17,17,0.66)" }}
            >
              Backend, data lakes &amp; interface craft. Filed from Sydney —
              <span style={{ color: ACCENT }}> all others must bring data.</span>
            </motion.p>
          </div>

          {/* ---------- rule + travelling percentage ---------- */}
          <div className="relative mt-7 md:mt-9">
            <div className="h-[3px] w-full" style={{ backgroundColor: "rgba(17,17,17,0.12)" }} />
            <motion.div
              className="absolute left-0 top-0 h-[3px]"
              style={{ backgroundColor: INK }}
              animate={{ width: `${count}%` }}
              transition={{ ease: "linear", duration: 0.12 }}
            />
            <motion.div
              className="absolute -top-3 flex items-center"
              style={{ left: `${count}%` }}
              animate={{ x: "-50%" }}
              transition={{ duration: 0 }}
            >
              <span
                className="font-mono text-[10px] md:text-xs font-bold px-2 py-1 tabular-nums"
                style={{ backgroundColor: ACCENT, color: CREAM }}
                data-testid="preloader-count"
              >
                {String(count).padStart(3, "0")}%
              </span>
            </motion.div>
          </div>

          {/* ---------- photographic plates ---------- */}
          <div className="flex-1 min-h-0 mt-6 md:mt-8 grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
            {PLATES.map((p, i) => (
              <motion.figure
                key={p.fig}
                className={`relative min-h-0 h-full flex flex-col ${i > 3 ? "hidden md:flex" : ""}`}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.45 + i * 0.1, ease: EASE }}
              >
                <motion.div
                  className="relative flex-1 min-h-0 overflow-hidden"
                  style={{ backgroundColor: PAPER }}
                  initial={{ clipPath: "inset(100% 0 0 0)" }}
                  animate={{ clipPath: "inset(0% 0 0 0)" }}
                  transition={{ duration: 1.15, delay: 0.5 + i * 0.1, ease: EASE }}
                >
                  <motion.img
                    src={p.src}
                    alt={p.tag}
                    loading="eager"
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ filter: "grayscale(100%) contrast(1.12)" }}
                    initial={{ scale: 1.35 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 2.4, delay: 0.5 + i * 0.1, ease: EASE }}
                  />
                  {/* warm paper tint over photo */}
                  <div className="absolute inset-0" style={{ backgroundColor: CREAM, opacity: 0.12 }} />
                  {/* accent stripe grows with progress on the active plate */}
                  <motion.div
                    className="absolute bottom-0 left-0 h-[3px]"
                    style={{ backgroundColor: ACCENT }}
                    animate={{ width: `${Math.max(0, Math.min(100, (count - i * 20) * 5))}%` }}
                    transition={{ ease: "linear", duration: 0.15 }}
                  />
                </motion.div>

                <figcaption className="mt-2 flex items-center justify-between font-mono text-[8px] md:text-[9px] uppercase tracking-[0.2em]">
                  <span style={{ color: "rgba(17,17,17,0.5)" }}>{p.fig}</span>
                  <span>{p.tag}</span>
                </figcaption>
              </motion.figure>
            ))}
          </div>

          {/* ---------- footer ---------- */}
          <div
            className="mt-5 md:mt-7 pt-4 flex items-center justify-between border-t"
            style={{ borderColor: "rgba(17,17,17,0.18)" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex items-center gap-3"
            >
              <motion.span
                className="inline-block h-2 w-2"
                style={{ backgroundColor: ACCENT }}
                animate={{ opacity: [1, 0.15, 1] }}
                transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
              />
              <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.3em]">
                {count < 45 ? "Setting the type" : count < 85 ? "Developing plates" : "Going to press"}
              </span>
            </motion.div>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.3em]"
              style={{ color: "rgba(17,17,17,0.55)" }}
            >
              Edition B · Editorial
            </motion.span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
