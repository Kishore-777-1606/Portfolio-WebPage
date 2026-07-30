import { useEffect, useRef, useState } from "react";

export function useActiveSection(sectionIds: readonly string[]) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? "");
  // Keep a ref to avoid stale closure issues inside scroll handler
  const activePosRef = useRef<string>(sectionIds[0] ?? "");

  useEffect(() => {
    const ids = [...sectionIds];

    // Fallback: pick the section whose top is closest to (but not past)
    // the viewport's 30% mark from the top.
    function getActiveByScrool(): string {
      const midY = window.scrollY + window.innerHeight * 0.3;

      // Check if we're near the very bottom of the page → last section
      const nearBottom =
        window.scrollY + window.innerHeight >= document.body.scrollHeight - 4;
      if (nearBottom) return ids[ids.length - 1] ?? ids[0];

      let best = ids[0];
      let bestDist = Infinity;

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= midY) {
          const dist = midY - top;
          if (dist < bestDist) {
            bestDist = dist;
            best = id;
          }
        }
      }
      return best ?? ids[0];
    }

    // IntersectionObserver: covers the standard scroll-into-view cases
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.filter((e) => e.isIntersecting);
        if (!intersecting.length) return;

        // Pick the entry with the greatest intersection ratio;
        // if tied, prefer the one earlier in the list (higher on page)
        intersecting.sort((a, b) => {
          if (Math.abs(b.intersectionRatio - a.intersectionRatio) > 0.05) {
            return b.intersectionRatio - a.intersectionRatio;
          }
          return ids.indexOf(a.target.id) - ids.indexOf(b.target.id);
        });

        const next = intersecting[0]?.target.id;
        if (next && next !== activePosRef.current) {
          activePosRef.current = next;
          setActiveId(next);
        }
      },
      {
        // Generous rootMargin so transitions between sections are caught
        rootMargin: "-10% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1.0],
      },
    );

    elements.forEach((el) => observer.observe(el));

    // Scroll listener as safety net for cases the observer misses
    // (e.g. very long sections, hash navigation, programmatic scroll)
    function onScroll() {
      const next = getActiveByScrool();
      if (next && next !== activePosRef.current) {
        activePosRef.current = next;
        setActiveId(next);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });

    // Run once on mount so initial state is correct
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [sectionIds]);

  return activeId;
}
