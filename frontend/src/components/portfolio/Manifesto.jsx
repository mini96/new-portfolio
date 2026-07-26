import { motion } from "framer-motion";
import { PROFILE, CHAPTERS, IMAGES } from "../../data";
import { ChapterHeading, Reveal, Plate } from "./Shared";

const words = PROFILE.motto.split(" ");

export default function Manifesto() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-36 px-6 md:px-12"
      style={{ borderTop: "1px solid var(--border)" }}
      data-testid="about-section"
    >
      <div className="mx-auto max-w-[1600px]">
        <ChapterHeading number={CHAPTERS.about} title="Manifesto" kicker="A note from the desk" testid="about-heading" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-10">
          <div className="md:col-span-7">
            <p className="font-display text-3xl sm:text-4xl md:text-5xl leading-[1.12] tracking-tight text-[var(--text-primary)] flex flex-wrap gap-x-3">
              {words.map((w, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0.15, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className={w.startsWith("data") ? "italic" : ""}
                  style={w.startsWith("data") ? { color: "var(--accent)" } : undefined}
                >
                  {w}
                </motion.span>
              ))}
            </p>

            <Reveal delay={0.15} className="mt-10 max-w-2xl">
              <p
                className="font-body text-base md:text-lg leading-relaxed text-[var(--text-secondary)] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-[48px] first-letter:leading-[0.75] first-letter:font-black first-letter:text-[var(--text-primary)]"
              >
                {PROFILE.about}
              </p>
            </Reveal>

            <Reveal delay={0.25} className="mt-10">
              <div className="flex flex-wrap gap-x-10 gap-y-4" style={{ borderTop: "1px solid var(--border)", paddingTop: "1.25rem" }}>
                {[
                  { k: "Based in", v: PROFILE.location },
                  { k: "Focus", v: "Backend · Data · UX" },
                  { k: "Currently", v: "IT Officer @ Lumicare" },
                  { k: "Status", v: "Open to conversations" },
                ].map((item) => (
                  <div key={item.k} className="min-w-[150px]">
                    <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-[var(--text-secondary)] mb-1.5">
                      {item.k}
                    </p>
                    <p className="font-body text-sm text-[var(--text-primary)]">{item.v}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-5">
            <Plate
              src={IMAGES.about.src}
              fig={IMAGES.about.fig}
              tag={IMAGES.about.tag}
              alt="Hands working at a laptop"
              className="h-[420px] md:h-[560px]"
              testid="about-plate"
            />
            <Reveal delay={0.2} className="mt-5">
              <p className="font-serif italic text-base leading-relaxed text-[var(--text-secondary)]">
                &ldquo;My variety is my strength: I connect systems, move data where it needs to be, and shape the
                experience around it.&rdquo;
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
