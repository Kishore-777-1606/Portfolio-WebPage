import { motion } from "framer-motion";
import { ArrowUpRight, GitBranch } from "lucide-react";
import { PROJECTS } from "../data/content";
import { SectionHeader } from "./ui/SectionHeader";
import { Button } from "./ui/Button";

export function Projects() {
  return (
    <section
      id="projects"
      className="section-pad"
      aria-labelledby="projects-title"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="projects-title"
          label="Selected work"
          title="Projects"
          description="A selection of product surfaces and systems — each built with attention to craft, performance, and clarity."
        />

        <div className="project-grid">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.55,
                delay: Math.min(index * 0.07, 0.28),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="surface group flex flex-col overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-bg-elevated)]">
                <img
                  src={project.image}
                  alt={project.alt}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={750}
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-tertiary)] via-transparent to-transparent opacity-70"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[var(--color-border-subtle)] px-2.5 py-1 text-[0.7rem] font-medium uppercase tracking-[0.08em] text-[var(--color-text-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="mt-4 text-xl font-semibold tracking-tight text-[var(--color-text-primary)]">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <Button
                    href={project.liveUrl}
                    external
                    size="sm"
                    variant="secondary"
                    icon={
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    }
                  >
                    Live demo
                  </Button>
                  {/* Only show Code button when a real repo URL exists */}
                  {project.repoUrl !== "#" && (
                    <Button
                      href={project.repoUrl}
                      external
                      size="sm"
                      variant="ghost"
                      icon={
                        <GitBranch className="h-3.5 w-3.5" strokeWidth={1.75} />
                      }
                    >
                      Code
                    </Button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
