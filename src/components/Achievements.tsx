import { motion } from "framer-motion";
import { ACHIEVEMENTS } from "../data/content";
import { AnimatedCounter } from "./ui/AnimatedCounter";

export function Achievements() {
  return (
    <section
      id="about"
      className="section-pad border-y border-[var(--color-border-subtle)]"
      aria-labelledby="about-title"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 max-w-xl md:mb-14"
        >
          <p className="section-label mb-4">Impact</p>
          <h2 id="about-title" className="section-title">
            Numbers that matter
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-text-muted)]">
            Quiet metrics from years of shipping carefully considered software.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {ACHIEVEMENTS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="surface rounded-2xl p-6 md:p-7"
            >
              <AnimatedCounter
                value={item.value}
                suffix={item.suffix}
                className="block text-[clamp(2rem,5vw,2.75rem)] font-semibold tracking-tight text-[var(--color-text-primary)]"
              />
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
