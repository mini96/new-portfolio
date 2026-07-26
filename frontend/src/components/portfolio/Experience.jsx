import { motion } from "framer-motion";
import { EXPERIENCE, CERTS, CHAPTERS } from "../../data";
import { ChapterHeading, Reveal } from "./Shared";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 md:py-36 px-6 md:px-12"
      style={{ borderTop: "1px solid var(--border)" }}
      data-testid="experience-section"
    >
      <div className="mx-auto max-w-[1600px]">
        <ChapterHeading
          number={CHAPTERS.experience}
          title="Trajectory"
          kicker="Where the work happened"
          testid="experience-heading"
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-14">
          <div className="md:col-span-8" style={{ borderTop: "1px solid var(--border)" }}>
            {EXPERIENCE.map((job, i) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.05 }}
                className="group grid grid-cols-1 sm:grid-cols-12 gap-4 py-8 -mx-4 px-4 transition-colors"
                style={{ borderBottom: "1px solid var(--border)" }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--surface)")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                data-testid={`experience-${i}`}
              >
                <div className="sm:col-span-3">
                  <span className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--text-secondary)]">
                    {job.period}
                  </span>
                </div>
                <div className="sm:col-span-9">
                  <h3 className="font-display text-2xl md:text-3xl text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {job.role}
                  </h3>
                  <p className="font-mono text-sm mt-1" style={{ color: "var(--accent)" }}>
                    {job.company}
                  </p>
                  <p className="font-body text-sm md:text-base text-[var(--text-secondary)] mt-4 max-w-xl leading-relaxed">
                    {job.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="md:col-span-4">
            <Reveal>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--text-secondary)] mb-7">
                Credentials
              </p>
              <div className="flex flex-col gap-5">
                {CERTS.map((c) => (
                  <div
                    key={c.name}
                    className="p-6 transition-colors"
                    style={{ border: "1px solid var(--border)", backgroundColor: "var(--surface)" }}
                    data-testid={`cert-${c.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h4 className="font-display text-lg text-[var(--text-primary)] leading-tight">{c.name}</h4>
                      <span className="font-mono text-xs shrink-0" style={{ color: "var(--accent)" }}>
                        {c.year}
                      </span>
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
