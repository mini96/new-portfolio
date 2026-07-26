import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, CHAPTERS } from "../../data";
import { ChapterHeading } from "./Shared";

function ProjectRow({ project, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const even = index % 2 === 0;

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center py-14 md:py-20"
      style={{ borderTop: "1px solid var(--border)" }}
      data-testid={`project-${project.id}`}
    >
      <motion.a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        whileInView={{ clipPath: "inset(0% 0 0 0)" }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={`plate group relative block md:col-span-7 ${even ? "md:order-1" : "md:order-2"}`}
        data-testid={`project-image-${project.id}`}
      >
        <div className="relative aspect-[16/10] overflow-hidden" style={{ backgroundColor: "var(--surface)" }}>
          <motion.img
            src={project.image}
            alt={project.title}
            style={{ y }}
            className="absolute inset-0 h-[124%] w-full object-cover scale-105"
          />
          <span
            className="pointer-events-none absolute inset-0"
            style={{ boxShadow: "inset 0 0 0 1px var(--border)" }}
          />
          <span
            className="absolute left-0 top-0 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em]"
            style={{ backgroundColor: "var(--accent)", color: "var(--on-accent)" }}
          >
            Fig. 0{index + 5}
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em]">
          <span className="text-[var(--text-secondary)]">Plate {String(index + 1).padStart(2, "0")}</span>
          <span className="text-[var(--text-primary)]">{project.stack}</span>
        </div>
      </motion.a>

      <div className={`md:col-span-5 ${even ? "md:order-2" : "md:order-1"}`}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-5">
            <span className="font-mono text-xs" style={{ color: "var(--accent)" }}>
              P/{String(index + 1).padStart(2, "0")}
            </span>
            <span className="h-px w-10" style={{ backgroundColor: "var(--border)" }} />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              {project.year}
            </span>
          </div>

          <a href={project.link} target="_blank" rel="noopener noreferrer" data-cursor>
            <h3 className="font-display text-3xl md:text-4xl lg:text-[2.9rem] text-[var(--text-primary)] leading-[1.05] tracking-tight flex items-start gap-3 group">
              {project.title}
              <ArrowUpRight
                size={26}
                className="mt-2 shrink-0 text-[var(--text-secondary)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
              />
            </h3>
          </a>

          <p className="mt-6 font-body text-base leading-relaxed text-[var(--text-secondary)] max-w-md">
            {project.description}
          </p>

          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor
            className="mt-7 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
          >
            <span className="link-underline">Read the case</span>
            <ArrowUpRight size={13} />
          </a>
        </motion.div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="work"
      className="relative py-24 md:py-36 px-6 md:px-12"
      style={{ borderTop: "1px solid var(--border)" }}
      data-testid="work-section"
    >
      <div className="mx-auto max-w-[1600px]">
        <ChapterHeading number={CHAPTERS.work} title="Selected Work" kicker="Plates 01 — 03" testid="work-heading" />
        <div>
          {PROJECTS.map((p, i) => (
            <ProjectRow key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
