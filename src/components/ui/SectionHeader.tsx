import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

interface SectionHeaderProps {
  /** Applied as the `id` on the rendered `<h2>` so the parent `<section>` can
   *  use `aria-labelledby` pointing here — no extra sr-only h2 needed. */
  id?: string;
  label: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  id,
  label,
  title,
  description,
  className,
  align = "left",
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "mb-12 max-w-2xl md:mb-16",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p
        className={cn(
          "section-label mb-4",
          align === "center" && "justify-center",
        )}
      >
        {label}
      </p>
      {/* id allows the parent section to use aria-labelledby — no extra sr-only h2 needed */}
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed text-[var(--color-text-muted)] md:text-lg",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
