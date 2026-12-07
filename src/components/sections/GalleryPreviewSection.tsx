import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { GALLERY_CONFIG } from '@/data/gallery';
import { SectionHead } from '@/components/ui/SectionHead';
import { GalleryViewer } from '@/components/ui/GalleryViewer';
import { useReducedMotionPreference } from '@/hooks/useMediaQuery';

/**
 * DESIGN.md §5.11: one carousel row. "Show all photos" animates the row into a grid;
 * a photo opens the full-screen viewer, growing out of its thumbnail.
 */
export function GalleryPreviewSection() {
  const [expanded, setExpanded] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reducedMotion = useReducedMotionPreference();

  if (!EVENT_CONFIG.visibility.showGallery) return null;

  const items = GALLERY_CONFIG.items;

  const scrollTrack = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const toggleExpanded = () => {
    trackRef.current?.scrollTo({ left: 0 });
    setExpanded((value) => !value);
  };

  const closeViewer = () => {
    const index = openIndex;
    setOpenIndex(null);
    if (index !== null) requestAnimationFrame(() => triggerRefs.current[index]?.focus());
  };

  const iconButton =
    'touch-target inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--rule-strong)] text-[var(--ink)] hover:bg-[var(--stone)] transition-colors';

  return (
    <section className="panel" aria-labelledby="gallery-heading">
      <div className="panel-inner">
        <SectionHead
          id="gallery-heading"
          title="Inside the LaunchPad"
          actions={
            <>
              {!expanded && (
                <>
                  <button type="button" onClick={() => scrollTrack(-1)} aria-label="Previous photos" className={iconButton}>
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button type="button" onClick={() => scrollTrack(1)} aria-label="Next photos" className={iconButton}>
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
              <button type="button" onClick={toggleExpanded} aria-expanded={expanded} aria-controls="gallery-track" className="btn btn-ghost">
                {expanded ? 'Show fewer' : 'Show all photos'}
              </button>
            </>
          }
        />

        <MotionConfig reducedMotion="user" transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}>
          <LayoutGroup>
            <motion.ul
              layout
              id="gallery-track"
              ref={trackRef}
              className={`list-none p-0 m-0 ${
                expanded
                  ? 'grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4'
                  : 'flex gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar'
              }`}
            >
              {items.map((item, index) => (
                <motion.li
                  layout
                  key={item.id}
                  className={expanded ? '' : 'shrink-0 snap-start w-[80%] sm:w-[46%] lg:w-[38%]'}
                >
                  <button
                    type="button"
                    ref={(node) => {
                      triggerRefs.current[index] = node;
                    }}
                    onClick={() => setOpenIndex(index)}
                    aria-label={`Open photo ${index + 1}: ${item.title}, ${item.edition}`}
                    className="media-link block w-full text-left"
                  >
                    {openIndex === index ? (
                      <div className="aspect-[16/10] rounded-[var(--radius-md)] bg-[var(--stone)]" />
                    ) : (
                      <motion.div layoutId={`gallery-photo-${item.id}`} className="media aspect-[16/10]">
                        <img src={item.src} alt="" loading="lazy" decoding="async" />
                      </motion.div>
                    )}
                  </button>
                </motion.li>
              ))}
            </motion.ul>

            <AnimatePresence>
              {openIndex !== null && (
                <GalleryViewer items={items} index={openIndex} onIndexChange={setOpenIndex} onClose={closeViewer} />
              )}
            </AnimatePresence>
          </LayoutGroup>
        </MotionConfig>

        <p className="mt-6">
          <Link to="/gallery" className="text-link">
            Open the full gallery
          </Link>
        </p>
      </div>
    </section>
  );
}
