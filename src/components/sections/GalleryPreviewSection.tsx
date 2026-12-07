import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'framer-motion';
import { EVENT_CONFIG } from '@/data/event';
import { GALLERY_CONFIG, type GalleryItem } from '@/data/gallery';
import { SectionHead } from '@/components/ui/SectionHead';
import { GalleryViewer } from '@/components/ui/GalleryViewer';
import { useReducedMotionPreference } from '@/hooks/useMediaQuery';

/**
 * DESIGN.md §5.11: an endless, self-moving row of photos. It pauses on hover, on keyboard
 * focus, with the Pause toggle (WCAG 2.2.2) and while the viewer is open. Clicking a
 * photo opens the full-screen viewer, growing out of its thumbnail. Reduced motion: a static grid.
 */
export function GalleryPreviewSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reducedMotion = useReducedMotionPreference();

  if (!EVENT_CONFIG.visibility.showGallery) return null;

  const items = GALLERY_CONFIG.items;

  const closeViewer = () => {
    const index = openIndex;
    setOpenIndex(null);
    if (index !== null) requestAnimationFrame(() => triggerRefs.current[index]?.focus());
  };

  const photo = (item: GalleryItem, index: number, copy: boolean) => (
    <li
      key={`${copy ? 'copy' : 'main'}-${item.id}`}
      aria-hidden={copy || undefined}
      className={reducedMotion ? '' : 'shrink-0 w-[72vw] sm:w-[40vw] lg:w-[30vw] max-w-[460px]'}
    >
      <button
        type="button"
        tabIndex={copy ? -1 : undefined}
        ref={copy ? undefined : (node) => {
          triggerRefs.current[index] = node;
        }}
        onClick={() => setOpenIndex(index)}
        aria-label={copy ? undefined : `Open photo ${index + 1}: ${item.title}, ${item.edition}`}
        className="media-link block w-full text-left"
      >
        {!copy && openIndex === index ? (
          <div className="aspect-[16/10] rounded-[var(--radius-md)] bg-[var(--stone)]" />
        ) : (
          <motion.div layoutId={copy ? undefined : `gallery-photo-${item.id}`} className="media aspect-[16/10]">
            <img src={item.src} alt="" loading="lazy" decoding="async" />
          </motion.div>
        )}
      </button>
    </li>
  );

  const stopped = paused || openIndex !== null;

  return (
    <section className="panel" aria-labelledby="gallery-heading">
      <div className="panel-inner !pb-0">
        <SectionHead
          id="gallery-heading"
          title="Inside the LaunchPad"
          actions={
            <div className="flex items-center gap-6">
              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => setPaused((value) => !value)}
                  aria-pressed={paused}
                  className="text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)] min-h-[44px] inline-flex items-center"
                >
                  {paused ? 'Play' : 'Pause'}
                </button>
              )}
              <Link to="/gallery" className="text-link inline-flex items-center min-h-[44px]">
                Open the gallery
              </Link>
            </div>
          }
        />
      </div>

      <MotionConfig reducedMotion="user" transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}>
        <LayoutGroup>
          {reducedMotion ? (
            <ul className="container-editorial grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 list-none my-0 pb-[var(--section-y)]">
              {items.map((item, index) => photo(item, index, false))}
            </ul>
          ) : (
            <div className="gallery-marquee pb-[var(--section-y)]" data-paused={stopped || undefined}>
              <ul className="gallery-marquee-track flex gap-3 sm:gap-4 list-none p-0 m-0 w-max">
                {items.map((item, index) => photo(item, index, false))}
                {items.map((item, index) => photo(item, index, true))}
              </ul>
            </div>
          )}

          <AnimatePresence>
            {openIndex !== null && (
              <GalleryViewer items={items} index={openIndex} onIndexChange={setOpenIndex} onClose={closeViewer} />
            )}
          </AnimatePresence>
        </LayoutGroup>
      </MotionConfig>
    </section>
  );
}
