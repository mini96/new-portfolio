import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE, IMAGES } from "../../data";
import { Wipe } from "./Shared";

const EASE = [0.16, 1, 0.3, 1];

/**
 * Editorial hero — photo-led press cover.
 * Giant serif name, standfirst with drop cap, roles index and a row of three
 * parallaxing black & white plates. No 3D (that belongs to the neon theme).
 */
export default function HeroEditorial() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const plateY = [
    useTransform(scrollYProgress, [0, 1], [0, -70]),
    useTransform(scrollYProgress, [0, 1], [0, -150]),
    useTransform(scrollYProgress, [0, 1], [0, -30]),
  ];
  const nameY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const nameOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen w-full overflow-hidden px-6 md:px-12 pt-28 md:pt-32 pb-14"
      data-testid="hero-section"
    >
      <div className="mx-auto max-w-[1600px]">
        {/* masthead strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="flex items-center justify-between gap-6 pb-4"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-[var(--text-secondary)]">
            The {PROFILE.shortName} Press — Portfolio N° 01
          </span>
          <span className="hidden sm:flex items-center gap-3 font-mono text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-[var(--text-secondary)]">
            <span className="inline-block h-1.5 w-1.5" style={{ backgroundColor: "var(--accent)" }} />
            {PROFILE.location}
          </span>
          <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-[var(--text-secondary)]">
            {new Date().getFullYear()}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 pt-8 md:pt-12">
          {/* ---------------- type column ---------------- */}
          <div className="lg:col-span-7">
            <motion.h1
              style={{ y: nameY, opacity: nameOpacity }}
              className="font-display leading-[0.84] tracking-tight text-[var(--text-primary)]"
            >
              <span className="block text-[19vw] lg:text-[10vw] font-black">
                <Wipe delay={0.25}>{PROFILE.firstName}</Wipe>
              </span>
              <span className="mt-1 block text-[10.5vw] lg:text-[5.4vw] font-normal">
                <Wipe delay={0.5} duration={0.95}>
                  <em className="italic" style={{ color: "var(--accent)" }}>
                    Gedion
                  </em>
                </Wipe>{" "}
                <Wipe delay={0.62} duration={0.95}>
                  <span className="font-black">Asfaw</span>
                </Wipe>
              </span>
            </motion.h1>

            {/* standfirst with drop cap */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.85, ease: EASE }}
              className="mt-8 max-w-xl pl-5 font-body text-base md:text-lg leading-relaxed text-[var(--text-secondary)]"
              style={{ borderLeft: "2px solid var(--accent)" }}
            >
              {PROFILE.bio}
            </motion.p>

            {/* roles index */}
            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="mt-10 max-w-md"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              {PROFILE.roles.map((r, i) => (
                <li
                  key={r}
                  className="flex items-baseline justify-between py-3"
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--accent)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[11px] md:text-xs uppercase tracking-[0.22em] text-[var(--text-primary)]">
                    {r}
                  </span>
                </li>
              ))}
            </motion.ul>

            <motion.a
              href={`mailto:${PROFILE.email}`}
              data-cursor
              data-testid="hero-email"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.15 }}
              className="mt-8 inline-flex items-center gap-2 font-display text-lg md:text-xl text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors group"
            >
              <span className="link-underline">{PROFILE.email}</span>
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </motion.a>
          </div>

          {/* ---------------- photographic plates ---------------- */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-3 md:gap-4">
            {IMAGES.heroPlates.map((p, i) => (
              <motion.figure
                key={p.fig}
                className="plate flex flex-col"
                style={{ y: plateY[i], marginTop: i === 1 ? "2.5rem" : i === 2 ? "1rem" : 0 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 + i * 0.12 }}
                data-testid={`hero-plate-${i}`}
              >
                <motion.div
                  className="relative overflow-hidden"
                  style={{ backgroundColor: "var(--surface)" }}
                  initial={{ clipPath: "inset(100% 0 0 0)" }}
                  animate={{ clipPath: "inset(0% 0 0 0)" }}
                  transition={{ duration: 1.2, delay: 0.55 + i * 0.12, ease: EASE }}
                >
                  <motion.img
                    src={p.src}
                    alt={p.tag}
                    className="h-[34vh] lg:h-[52vh] w-full object-cover"
                    initial={{ scale: 1.3 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 2.4, delay: 0.55 + i * 0.12, ease: EASE }}
                  />
                  <span
                    className="pointer-events-none absolute inset-0"
                    style={{ boxShadow: "inset 0 0 0 1px var(--border)" }}
                  />
                </motion.div>
                <figcaption className="mt-2 flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.2em]">
                  <span className="text-[var(--text-secondary)]">{p.fig}</span>
                  <span className="text-[var(--text-primary)]">{p.tag}</span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>

        {/* footer line of the cover */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="mt-10 md:mt-14 flex items-center justify-between pt-4"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-[var(--text-secondary)]">
            In God we trust — all others must bring data
          </span>
          <motion.span
            animate={{ y: [0, 7, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="flex items-center gap-2 font-mono text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-[var(--text-primary)]"
          >
            Scroll
            <ArrowDown size={13} style={{ color: "var(--accent)" }} />
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
