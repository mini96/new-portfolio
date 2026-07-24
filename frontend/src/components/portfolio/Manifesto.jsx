import { motion } from "framer-motion";
import { PROFILE, CHAPTERS } from "../../data";
import { ChapterHeading, Reveal } from "./Shared";

const words = PROFILE.motto.split(" ");

export default function Manifesto() {
  return (
    <section
      id="about"
      className="relative border-t border-white/10 py-24 md:py-40 px-6 md:px-12"
      data-testid="about-section"
    >
      <div className="mx-auto max-w-[1600px]">
        <ChapterHeading number={CHAPTERS.about} title="Manifesto" testid="about-heading" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-8">
            <p className="font-display text-3xl sm:text-4xl md:text-5xl leading-[1.15] tracking-tight text-white flex flex-wrap gap-x-4">
              {words.map((w, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0.12 }}
                  whileInView={{ opacity: w === "data." || w === "—" ? 1 : 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className={w.startsWith("data") ? "text-[var(--accent)]" : ""}
                >
                  {w}
                </motion.span>
              ))}
            </p>

            <Reveal delay={0.2} className="mt-12 max-w-2xl">
              <p className="font-body text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
                {PROFILE.about}
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-4 md:border-l border-white/10 md:pl-8 flex flex-col gap-8">
            {[
              { k: "Based in", v: PROFILE.location },
              { k: "Focus", v: "Backend · Data · UX" },
              { k: "Currently", v: "Software Engineer @ Droniq" },
              { k: "Status", v: "Open to conversations" },
            ].map((item, i) => (
              <Reveal key={item.k} delay={i * 0.1}>
                <div className="border-b border-white/10 pb-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)] mb-2">
                    {item.k}
                  </p>
                  <p className="font-body text-white text-sm">{item.v}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
