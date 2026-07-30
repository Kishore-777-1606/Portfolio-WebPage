import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { ROLES, SITE } from "../data/content";
import { Button } from "./ui/Button";
import Profile from "../components/assets/Profile_image.png";

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  // Single active state — drives the image effect on ALL devices
  const [isActive, setIsActive] = useState(false);
  // Direct DOM ref for the profile card — native touch listeners attach here
  const cardRef = useRef<HTMLDivElement>(null);
  const touchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Role rotator interval
  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  // ── Native touch listeners attached directly to DOM (bypasses React's
  //    synthetic event system which gets blocked by passive scroll on mobile) ──
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const onTouchStart = () => {
      if (touchTimeoutRef.current) clearTimeout(touchTimeoutRef.current);
      setIsActive(true);
    };

    // Revert immediately when finger lifts — mirrors mouseLeave on desktop
    const onTouchEnd = () => {
      if (touchTimeoutRef.current) clearTimeout(touchTimeoutRef.current);
      // Small delay so the color flash is visible on a quick tap
      touchTimeoutRef.current = setTimeout(() => setIsActive(false), 600);
    };

    const onTouchCancel = () => {
      if (touchTimeoutRef.current) clearTimeout(touchTimeoutRef.current);
      setIsActive(false);
    };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchCancel, { passive: true });

    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchCancel);
      if (touchTimeoutRef.current) clearTimeout(touchTimeoutRef.current);
    };
  }, []);

  // ── Mouse handlers for desktop ──
  const handleMouseEnter = () => {
    if (touchTimeoutRef.current) clearTimeout(touchTimeoutRef.current);
    setIsActive(true);
  };
  const handleMouseLeave = () => {
    if (touchTimeoutRef.current) clearTimeout(touchTimeoutRef.current);
    setIsActive(false);
  };

  // Precompute widest role for stable layout
  const longestRole = ROLES.reduce((a, b) => (a.length >= b.length ? a : b));

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-20"
      aria-label="Introduction"
    >
      {/* Ambient light */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 70% 20%, rgba(255,255,255,0.04), transparent 60%), radial-gradient(ellipse 50% 40% at 10% 80%, rgba(255,255,255,0.025), transparent 55%)",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:px-8 md:py-24 lg:gap-20">
        {/* Copy */}
        <div className="order-2 md:order-1">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="section-label mb-6"
          >
            Available for projects
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-[clamp(2.5rem,7vw,4.25rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-[var(--color-text-primary)]"
          >
            {SITE.name}
          </motion.h1>

          {/* Role rotator — fixed width, no jump */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[clamp(1.15rem,2.8vw,1.5rem)] text-[var(--color-text-muted)]"
          >
            <span className="font-normal">I am </span>
            <span
              className="role-slot relative overflow-hidden font-medium text-[var(--color-text-primary)]"
              style={{ minWidth: `${longestRole.length * 0.58}em` }}
              aria-live="polite"
            >
              {/* Invisible sizer for stable height + max width */}
              <span className="invisible select-none" aria-hidden>
                {longestRole}
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES[roleIndex]}
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-110%", opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 flex items-center"
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 max-w-lg text-base leading-relaxed text-justify text-[var(--color-text-muted)] md:text-lg"
          >
            {SITE.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button
              href="#projects"
              size="lg"
              icon={<ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById("projects");
                if (!el) return;
                const top =
                  el.getBoundingClientRect().top + window.scrollY - 80;
                window.scrollTo({ top, behavior: "smooth" });
              }}
            >
              View work
            </Button>
            <Button
              href="#contact"
              variant="secondary"
              size="lg"
              icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById("contact");
                if (!el) return;
                const top =
                  el.getBoundingClientRect().top + window.scrollY - 80;
                window.scrollTo({ top, behavior: "smooth" });
              }}
            >
              Get in touch
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-12 flex items-center gap-6 text-sm text-[var(--color-text-muted)]"
          >
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-text-muted)] opacity-40" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-text-secondary)]" />
              </span>
              Open to opportunities
            </span>
            <span className="hidden h-3 w-px bg-[var(--color-border-default)] sm:block" />
            <span className="hidden sm:inline">{SITE.location}</span>
          </motion.div>
        </div>

        {/* Profile ─────────────────────────────────────────────────────────
            isActive is set by:
              • onMouseEnter / onMouseLeave  →  desktop hover
              • native touchstart / touchend →  mobile tap (attached via ref)
            All visual changes are pure inline styles so there is zero
            CSS-specificity conflict with Tailwind classes.
        ──────────────────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center md:order-2 md:justify-end"
        >
          <div
            ref={cardRef}
            className="relative w-full max-w-[320px] sm:max-w-[360px] md:max-w-[400px]"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{ cursor: "pointer", WebkitTapHighlightColor: "transparent" }}
          >
            {/* Soft outer glow */}
            <div
              aria-hidden
              className="absolute -inset-4 rounded-[2rem] blur-2xl"
              style={{
                background:
                  "radial-gradient(circle at 50% 40%, rgba(255,255,255,0.08), transparent 65%)",
                opacity: isActive ? 0.85 : 0.55,
                transition: "opacity 0.55s ease",
              }}
            />

            {/* Card — lifts on active */}
            <div
              className="relative overflow-hidden rounded-[1.5rem] border border-[var(--color-border-default)] bg-[var(--color-bg-elevated)] p-2 shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
              style={{
                transform: isActive ? "translateY(-6px)" : "translateY(0px)",
                transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.1rem] bg-[var(--color-bg-tertiary)]">
                {/* Image — B&W at rest, full colour on active */}
                <img
                  src={Profile}
                  alt={`${SITE.name} — professional portrait`}
                  className="h-full w-full object-cover object-top"
                  style={{
                    filter: isActive ? "grayscale(0%)" : "grayscale(100%)",
                    transform: isActive ? "scale(1.05)" : "scale(1)",
                    transition:
                      "filter 0.7s cubic-bezier(0.22,1,0.36,1), transform 0.7s cubic-bezier(0.22,1,0.36,1)",
                    willChange: "filter, transform",
                  }}
                  width={800}
                  height={1000}
                  loading="eager"
                  decoding="async"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80"
                />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/70">
                    Portfolio
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    {SITE.role}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
