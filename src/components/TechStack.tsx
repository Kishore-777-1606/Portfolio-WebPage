import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  BrainCircuit,
  Braces,
  CircuitBoard,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode2,
  FlaskConical,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  LayoutGrid,
  Link2,
  Lock,
  Network,
  Package,
  Palette,
  Puzzle,
  Server,
  Settings2,
  Shield,
  Sparkles,
  Terminal,
  TestTube2,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";
import { STACK, STACK_CATEGORIES, type StackCategory } from "../data/content";
import { SectionHeader } from "./ui/SectionHeader";
import { cn } from "../utils/cn";

// ─── Icon map — keyed by technology name ─────────────────────────────────────
const ICON_MAP: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  Java:              Coffee,
  JavaScript:        Braces,
  "C#":              Code2,
  Python:            Terminal,
  C:                 FileCode2,
  React:             Zap,
  HTML5:             Globe,
  CSS3:              Palette,
  "Spring Boot":     Layers,
  "Spring Data JPA": Database,
  Hibernate:         Package,
  "Node.js":         Server,
  "Express.js":      Workflow,
  "REST APIs":       Network,
  "JWT Auth":        KeyRound,
  MySQL:             Database,
  MongoDB:           CircuitBoard,
  Git:               GitBranch,
  GitHub:            Lock,
  Postman:           TestTube2,
  Maven:             Settings2,
  "IntelliJ IDEA":   Cpu,
  "VS Code":         FileCode2,
  "MySQL Workbench": Wrench,
  Vercel:            Zap,
  ".NET":            Puzzle,
  "Avalonia UI":     LayoutGrid,
  "Dep. Injection":  Link2,
  "Clean Arch.":     Layers,
  "OpenAI API":      BrainCircuit,
  "AI Integration":  Sparkles,
  "Prompt Eng.":     FlaskConical,
  OOP:               Shield,
  "MVC Arch.":       Layers,
  "Layered Arch.":   LayoutGrid,
  CRUD:              Settings2,
  "Auth & Authz.":   KeyRound,
  "DB Design":       Database,
};

// Category accent colours
const ACCENT: Record<string, string> = {
  Languages: "from-amber-500/10  to-amber-500/5  border-amber-500/20",
  Frontend:  "from-sky-500/10    to-sky-500/5    border-sky-500/20",
  Backend:   "from-violet-500/10 to-violet-500/5 border-violet-500/20",
  Database:  "from-emerald-500/10 to-emerald-500/5 border-emerald-500/20",
  Tools:     "from-rose-500/10   to-rose-500/5   border-rose-500/20",
  Learning:  "from-orange-500/10 to-orange-500/5 border-orange-500/20",
  AI:        "from-fuchsia-500/10 to-fuchsia-500/5 border-fuchsia-500/20",
  Concepts:  "from-teal-500/10   to-teal-500/5   border-teal-500/20",
};

const DOT: Record<string, string> = {
  Languages: "bg-amber-400",
  Frontend:  "bg-sky-400",
  Backend:   "bg-violet-400",
  Database:  "bg-emerald-400",
  Tools:     "bg-rose-400",
  Learning:  "bg-orange-400",
  AI:        "bg-fuchsia-400",
  Concepts:  "bg-teal-400",
};

export function TechStack() {
  const [active, setActive] = useState<StackCategory>("All");

  const visible =
    active === "All"
      ? STACK
      : STACK.filter((t) => t.category === active);

  return (
    <section id="stack" className="section-pad" aria-labelledby="stack-title">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="stack-title"
          label="Capabilities"
          title="Tech stack"
          description="Everything I use to design, build, and ship — from languages and frameworks to tools and concepts."
        />

        {/* ── Filter Buttons (aria-pressed, no incomplete tabpanel) ── */}
        <div
          className="mb-10 flex flex-wrap gap-2"
          aria-label="Filter tech stack by category"
        >
          {STACK_CATEGORIES.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                aria-pressed={isActive}
                onClick={() => setActive(cat)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all duration-200",
                  isActive
                    ? "border-[var(--color-border-default)] bg-[var(--color-bg-elevated)] text-[var(--color-text-primary)]"
                    : "border-[var(--color-border-subtle)] text-[var(--color-text-muted)] hover:border-[var(--color-border-default)] hover:text-[var(--color-text-secondary)]",
                )}
              >
                {cat !== "All" && (
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      isActive
                        ? (DOT[cat] ?? "bg-[var(--color-text-muted)]")
                        : "bg-[var(--color-text-muted)] opacity-50",
                    )}
                    aria-hidden
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        {/* ── Grid ── */}
        <motion.ul
          layout
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
          aria-label={`Tech stack — ${active === "All" ? "all categories" : active}`}
        >
          <AnimatePresence mode="popLayout">
            {visible.map((tech, index) => {
              const Icon = ICON_MAP[tech.name] ?? BookOpen;
              const accent = ACCENT[tech.category] ?? "";
              const dot = DOT[tech.category] ?? "bg-[var(--color-text-muted)]";
              return (
                <motion.li
                  key={tech.name}
                  layout
                  initial={{ opacity: 0, scale: 0.92, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.88, y: -8 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.025,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div
                    className={cn(
                      "group flex h-full flex-col items-start gap-3 rounded-2xl border bg-gradient-to-b p-4 transition-all duration-300",
                      "hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.22)]",
                      accent ||
                        "from-[var(--color-bg-tertiary)] to-[var(--color-bg-tertiary)] border-[var(--color-border-subtle)]",
                    )}
                  >
                    {/* Icon */}
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-bg-elevated)] text-[var(--color-text-secondary)] transition-colors duration-300 group-hover:text-[var(--color-text-primary)]">
                      <Icon className="h-[1.0625rem] w-[1.0625rem]" strokeWidth={1.5} />
                    </span>

                    {/* Text */}
                    <div className="min-w-0">
                      <p className="truncate text-[0.8125rem] font-semibold tracking-tight text-[var(--color-text-primary)]">
                        {tech.name}
                      </p>
                      <p className="mt-0.5 truncate text-[0.6875rem] text-[var(--color-text-muted)]">
                        {tech.note}
                      </p>
                    </div>

                    {/* Category dot */}
                    <div className="mt-auto flex items-center gap-1.5" aria-hidden>
                      <span className={cn("h-1.5 w-1.5 rounded-full opacity-70", dot)} />
                      <span className="text-[0.625rem] font-medium uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
                        {tech.category}
                      </span>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>

        <p className="mt-8 text-xs text-[var(--color-text-muted)]">
          Showing {visible.length} of {STACK.length} technologies
        </p>
      </div>
    </section>
  );
}
