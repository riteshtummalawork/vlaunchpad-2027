import { HOST_LOGOS } from '@/data/hostLogos';

/**
 * DESIGN.md §5.3: the three host logos in a slim strip of ruled cells directly under the hero.
 * White, so the crimson logos keep their full brand colour. One row on sm and up:
 * "Co-hosted by" | VSB | IIEC | V-TBIF, split by full-height rules. On phones the label sits on
 * its own line above the three logos. No motion.
 */
export function HostStrip() {
  return (
    <aside aria-labelledby="host-strip-label" className="border-t border-[var(--rule-strong)] bg-[var(--white)]">
      <div className="container-editorial sm:grid sm:grid-cols-[auto_1fr]">
        <p
          id="host-strip-label"
          className="pt-3 text-[13px] leading-none text-[var(--muted)] sm:flex sm:items-center sm:pr-8 sm:pt-0 sm:text-[15px]"
        >
          Co-hosted by
        </p>
        <ul className="grid grid-cols-3">
          {HOST_LOGOS.map((logo, i) => (
            <li
              key={logo.id}
              className={`flex h-[72px] items-center justify-center px-3 sm:h-20 sm:border-l sm:border-[var(--rule)] sm:px-6 lg:h-[94px] ${
                i > 0 ? 'border-l border-[var(--rule)]' : ''
              }`}
            >
              <img
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                loading="eager"
                className={`max-w-full object-contain ${logo.className}`}
              />
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
