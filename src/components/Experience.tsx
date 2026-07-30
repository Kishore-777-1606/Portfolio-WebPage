import { motion } from "framer-motion";
import { EXPERIENCE } from "../data/content";
import { SectionHeader } from "./ui/SectionHeader";

export function Experience() {
  return (
    <section
      id="experience"
      className="section-pad"
      aria-labelledby="experience-title"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="experience-title"
          label="Journey"
          title="Experience"
          description="My journey through internships, academic projects, and hands-on software development—building practical solutions while continuously learning modern technologies."
        />

        <div className="relative">
          <div className="timeline-line" aria-hidden />

          <ol className="space-y-8 md:space-y-0">
            {EXPERIENCE.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <li
                  key={item.id}
                  className="relative md:grid md:grid-cols-2 md:gap-12 md:pb-14"
                >
                  {/* Dot */}
                  <span
                    aria-hidden
                    className="absolute left-0 top-2 z-10 flex h-[0.9375rem] w-[0.9375rem] items-center justify-center rounded-full border border-[var(--color-border-default)] bg-[var(--color-bg-primary)] md:left-1/2 md:-translate-x-1/2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-text-secondary)]" />
                  </span>

                  <motion.article
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={[
                      "surface group ml-8 rounded-2xl p-6 md:ml-0 md:p-7",
                      isLeft
                        ? "md:col-start-1 md:mr-6 md:text-right"
                        : "md:col-start-2 md:ml-6",
                    ].join(" ")}
                  >
                    <div className="flex flex-col gap-1 items-start">
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                        {item.period}
                      </p>
                      <h3 className="mt-2 text-xl font-semibold tracking-tight text-[var(--color-text-primary)]">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-[var(--color-text-secondary)]">
                        {item.company}
                        <span className="mx-2 text-[var(--color-text-muted)]">
                          ·
                        </span>
                        <span className="font-normal text-[var(--color-text-muted)]">
                          {item.location}
                        </span>
                      </p>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-muted)] text-left">
                      {item.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[var(--color-border-subtle)] pt-5 text-left">
                      {item.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex gap-2 text-sm text-[var(--color-text-secondary)]"
                        >
                          <span
                            aria-hidden
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-text-muted)]"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
