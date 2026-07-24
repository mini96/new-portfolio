import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, CHAPTERS } from "../../data";
import { ChapterHeading } from "./Shared";

function ProjectRow({ project, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const even = index % 2 === 0;

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center py-16 md:py-24 border-t border-white/10"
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
        className={`group relative block overflow-hidden md:col-span-7 ${even ? "md:order-1" : "md:order-2"}`}
        data-testid={`project-image-${project.id}`}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-[var(--surface)]">
          <motion.img
            src={project.image}
            alt={project.title}
            style={{ y }}
            className="absolute inset-0 h-[124%] w-full object-cover grayscale group-hover:grayscale-0 transition-[filter] duration-700 scale-105"
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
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
            <span className="font-mono text-xs text-[var(--accent)]">P/{String(index + 1).padStart(2, "0")}</span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              {project.year} · {project.stack}
            </span>
          </div>
          <a href={project.link} target="_blank" rel="noopener noreferrer" data-cursor>
            <h3 className="font-display text-3xl md:text-4xl lg:text-5xl text-white leading-tight tracking-tight flex items-start gap-3 group">
              {project.title}
              <ArrowUpRight
                size={28}
                className="mt-1 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--accent)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
              />
            </h3>
          </a>
          <p className="mt-6 font-body text-base leading-relaxed text-[var(--text-secondary)] max-w-md">
            {project.description}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="work"
      className="relative border-t border-white/10 py-24 md:py-40 px-6 md:px-12"
      data-testid="work-section"
    >
      <div className="mx-auto max-w-[1600px]">
        <ChapterHeading number={CHAPTERS.work} title="Selected Work" testid="work-heading" />
        <div>
          {PROJECTS.map((p, i) => (
            <ProjectRow key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
