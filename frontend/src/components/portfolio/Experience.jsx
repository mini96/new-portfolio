import { motion } from "framer-motion";
import { EXPERIENCE, CERTS, CHAPTERS } from "../../data";
import { ChapterHeading, Reveal } from "./Shared";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative border-t border-white/10 py-24 md:py-40 px-6 md:px-12"
      data-testid="experience-section"
    >
      <div className="mx-auto max-w-[1600px]">
        <ChapterHeading number={CHAPTERS.experience} title="Trajectory" testid="experience-heading" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          <div className="md:col-span-8">
            {EXPERIENCE.map((job, i) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.05 }}
                className="group grid grid-cols-1 sm:grid-cols-12 gap-4 py-8 border-b border-white/10 hover:bg-white/[0.02] transition-colors -mx-4 px-4"
                data-testid={`experience-${i}`}
              >
                <div className="sm:col-span-3">
                  <span className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--text-secondary)]">
                    {job.period}
                  </span>
                </div>
                <div className="sm:col-span-9">
                  <h3 className="font-display text-2xl md:text-3xl text-white group-hover:text-[var(--accent)] transition-colors">
                    {job.role}
                  </h3>
                  <p className="font-mono text-sm text-[var(--accent)] mt-1">{job.company}</p>
                  <p className="font-body text-sm md:text-base text-[var(--text-secondary)] mt-4 max-w-xl leading-relaxed">
                    {job.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="md:col-span-4">
            <Reveal>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)] mb-8">
                Credentials
              </p>
              <div className="flex flex-col gap-6">
                {CERTS.map((c) => (
                  <div key={c.name} className="border border-white/10 bg-white/[0.03] p-6 hover:border-[var(--accent)]/40 transition-colors" data-testid={`cert-${c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                    <div className="flex items-start justify-between gap-4">
                      <h4 className="font-display text-lg text-white leading-tight">{c.name}</h4>
                      <span className="font-mono text-xs text-[var(--accent)] shrink-0">{c.year}</span>
                    </div>
                    <p className="font-body text-sm text-[var(--text-secondary)] mt-2">{c.issuer}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
