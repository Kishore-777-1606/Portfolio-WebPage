import { MARQUEE_ITEMS } from "../data/content";

export function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      className="border-y border-[var(--color-border-subtle)] py-5"
      aria-label="Skills marquee"
    >
      <div className="overflow-hidden">
        <div className="marquee-track">
          {items.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="mx-6 inline-flex items-center gap-6 text-sm font-medium tracking-[0.08em] text-[var(--color-text-muted)] uppercase sm:mx-8 sm:text-[0.8125rem]"
            >
              {item}
              <span
                aria-hidden
                className="inline-block h-1 w-1 rounded-full bg-[var(--color-text-muted)] opacity-50"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
