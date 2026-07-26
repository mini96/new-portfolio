import { useState } from "react";
import { motion } from "framer-motion";
import { SKILLS, CHAPTERS } from "../../data";
import { ChapterHeading } from "./Shared";

export default function Skills() {
  const [active, setActive] = useState(null);

  return (
    <section
      id="skills"
      className="relative py-24 md:py-36 px-6 md:px-12"
      style={{ borderTop: "1px solid var(--border)" }}
      data-testid="skills-section"
    >
      <div className="mx-auto max-w-[1600px]">
        <ChapterHeading number={CHAPTERS.skills} title="Toolkit" kicker="Instruments of the trade" testid="skills-heading" />

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          style={{ borderTop: "1px solid var(--border)", borderLeft: "1px solid var(--border)" }}
        >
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
              className="group relative p-8 md:p-10 cursor-default overflow-hidden"
              style={{ borderBottom: "1px solid var(--border)", borderRight: "1px solid var(--border)" }}
            >
              <div
                className={`absolute inset-0 transition-transform duration-500 ease-out ${
                  active === i ? "translate-y-0" : "translate-y-full"
                }`}
                style={{ backgroundColor: "var(--accent)" }}
              />
              <div className="relative z-10">
                <span
                  className="font-mono text-xs transition-colors duration-300"
                  style={{ color: active === i ? "var(--on-accent)" : "var(--text-secondary)", opacity: active === i ? 0.75 : 1 }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3
                  className="font-display text-2xl md:text-3xl mt-4 transition-colors duration-300"
                  style={{ color: active === i ? "var(--on-accent)" : "var(--text-primary)" }}
                >
                  {skill.name}
                </h3>
                <p
                  className="font-body text-sm mt-2 transition-colors duration-300"
                  style={{ color: active === i ? "var(--on-accent)" : "var(--text-secondary)", opacity: active === i ? 0.85 : 1 }}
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
