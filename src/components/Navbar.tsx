import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { NAV_LINKS, SITE } from "../data/content";
import { useActiveSection } from "../hooks/useActiveSection";
import { useTheme } from "../hooks/useTheme";
import { cn } from "../utils/cn";

const sectionIds = NAV_LINKS.map((l) => l.id);

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const offset = 80;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const activeId = useActiveSection(sectionIds);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleNav = (id: string) => {
    setOpen(false);
    // Defer so mobile menu unmount doesn't steal focus/scroll
    requestAnimationFrame(() => scrollToSection(id));
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)]/92 supports-[backdrop-filter]:backdrop-blur-md"
            : "bg-transparent",
        )}
      >
        <nav
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-[4.25rem] md:px-8"
          aria-label="Primary"
        >
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="group relative z-10 text-sm font-semibold tracking-tight text-[var(--color-text-primary)]"
          >
            <span className="transition-opacity group-hover:opacity-70">
              {SITE.LogoName}
            </span>
          </a>

          {/* Desktop nav — indicator always stays in the DOM so layoutId
              can animate it smoothly between links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const active = activeId === link.id;
              return (
                <li key={link.id} className="relative">
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(link.id);
                    }}
                    className={cn(
                      "relative block rounded-full px-3.5 py-2 text-[0.8125rem] font-medium transition-colors duration-300",
                      active
                        ? "text-[var(--color-text-primary)]"
                        : "text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]",
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    {/* The indicator is always rendered so framer-motion can
                        animate position. Visibility is toggled via opacity so
                        the element stays in the layout tree. */}
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-0 rounded-full border border-[var(--color-border-default)] bg-[var(--color-bg-elevated)]"
                      animate={{ opacity: active ? 1 : 0 }}
                      transition={{
                        layout: {
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        },
                        opacity: { duration: 0.2 },
                      }}
                      style={{ originX: 0.5, originY: 0.5 }}
                    />
                    <span className="relative z-10">{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] transition-all duration-300 hover:border-[var(--color-border-default)] hover:text-[var(--color-text-primary)]"
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -40, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 40, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="inline-flex"
                >
                  {theme === "dark" ? (
                    <Sun className="h-4 w-4" strokeWidth={1.75} />
                  ) : (
                    <Moon className="h-4 w-4" strokeWidth={1.75} />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] transition-colors md:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? (
                <X className="h-4 w-4" strokeWidth={1.75} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[var(--color-bg-primary)] md:hidden"
          >
            <div className="flex h-full flex-col px-6 pb-10 pt-24">
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.3 }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(link.id);
                      }}
                      className={cn(
                        "block rounded-xl px-3 py-3.5 text-2xl font-medium tracking-tight transition-colors",
                        activeId === link.id
                          ? "text-[var(--color-text-primary)]"
                          : "text-[var(--color-text-muted)]",
                      )}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto border-t border-[var(--color-border-subtle)] pt-6">
                <p className="text-sm text-[var(--color-text-muted)]">
                  {SITE.email}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
