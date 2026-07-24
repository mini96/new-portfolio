import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { PROFILE } from "../../data";

const HeroScene = lazy(() => import("../../three/HeroScene"));

const lineReveal = {
  hidden: { y: "110%" },
  show: (i) => ({
    y: "0%",
    transition: { duration: 1.1, delay: 0.35 + i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

const Line = ({ children, i }) => (
  <span className="line-mask">
    <motion.span variants={lineReveal} custom={i} initial="hidden" animate="show" className="block">
      {children}
    </motion.span>
  </span>
);

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen w-full overflow-hidden" data-testid="hero-section">
      {/* 3D layer */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<div className="absolute inset-0 bg-[var(--bg)]" />}>
          <HeroScene />
        </Suspense>
      </div>

      {/* radial vignette to keep text legible */}
      <div className="absolute inset-0 z-[1] pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_30%,#050505_85%)]" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-6 md:px-12 min-h-screen flex flex-col justify-end pb-16 md:pb-24 pt-32">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8 flex items-center gap-4"
        >
          <span className="h-px w-12 bg-[var(--accent)]" />
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--text-secondary)]">
            {PROFILE.location}
          </span>
        </motion.div>

        <h1 className="font-display font-black uppercase leading-[0.85] tracking-tighter text-white text-[15vw] md:text-[11vw] lg:text-[9.5vw]">
          <Line i={0}>Menelik</Line>
          <Line i={1}>
            <span className="text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.55)]">Gedion</span>
          </Line>
          <Line i={2}>Asfaw<span className="text-[var(--accent)]">.</span></Line>
        </h1>

        <div className="mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="max-w-md font-body text-base md:text-lg text-[var(--text-secondary)] leading-relaxed"
          >
            {PROFILE.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.25, duration: 0.8 }}
            className="flex flex-wrap gap-x-6 gap-y-2"
          >
            {PROFILE.roles.map((r, i) => (
              <span key={r} className="font-mono text-xs uppercase tracking-[0.2em] text-white">
                <span className="text-[var(--accent)] mr-2">{String(i + 1).padStart(2, "0")}</span>
                {r}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.5 }, y: { repeat: Infinity, duration: 2 } }}
        className="absolute bottom-8 right-6 md:right-12 z-10 flex items-center gap-2"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--text-secondary)]">Scroll</span>
        <ArrowDown size={14} className="text-[var(--accent)]" />
      </motion.div>
    </section>
  );
}
