import { useState } from "react";
import { motion } from "framer-motion";
import { SKILLS, CHAPTERS } from "../../data";
import { ChapterHeading } from "./Shared";

export default function Skills() {
  const [active, setActive] = useState(null);
  return (
    <section
      id="skills"
      className="relative border-t border-white/10 py-24 md:py-40 px-6 md:px-12"
      data-testid="skills-section"
    >
      <div className="mx-auto max-w-[1600px]">
        <ChapterHeading number={CHAPTERS.skills} title="Toolkit" testid="skills-heading" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10">
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              data-testid={`skill-${skill.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              data-cursor
              className="group relative border-b border-r border-white/10 p-8 md:p-10 cursor-default overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-[var(--accent)] transition-transform duration-500 ease-out ${
                  active === i ? "translate-y-0" : "translate-y-full"
                }`}
              />
              <div className="relative z-10">
                <span
                  className={`font-mono text-xs transition-colors duration-300 ${
                    active === i ? "text-black/60" : "text-[var(--text-secondary)]"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3
                  className={`font-display text-2xl md:text-3xl mt-4 transition-colors duration-300 ${
                    active === i ? "text-black" : "text-white"
                  }`}
                >
                  {skill.name}
                </h3>
                <p
                  className={`font-body text-sm mt-2 transition-colors duration-300 ${
                    active === i ? "text-black/70" : "text-[var(--text-secondary)]"
                  }`}
                >
                  {skill.note}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
