import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Images } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { GALLERY_CONFIG, type GalleryItem } from '@/data/gallery';
import { RevealText } from '@/components/animations/RevealText';
import { useReducedMotionPreference } from '@/hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

function GalleryStreamCard({ item }: { item: GalleryItem }) {
  return (
    <Link
      to="/gallery"
      className="group shrink-0 w-[180px] sm:w-[205px] md:w-[220px] rounded-xl overflow-hidden border border-[var(--border-light)] bg-[var(--bg-card-dark)] text-[var(--text-light)] flex flex-col justify-between hover:border-[var(--brand-accent)] transition-colors"
    >
      <div className="aspect-[16/10] overflow-hidden flex items-center justify-center bg-[var(--bg-obsidian)]">
        <img
          src={item.src}
          alt={item.title}
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-3 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <span className="text-[11px] text-[var(--brand-gold)] block truncate">
            {item.edition}, {item.category}
          </span>
          <h3 className="font-display font-bold text-xs sm:text-sm text-[var(--text-light)] mt-0.5 truncate">
            {item.title}
          </h3>
        </div>
        <ArrowRight
          className="w-3.5 h-3.5 text-[var(--text-light-muted)] group-hover:text-[var(--text-light)] shrink-0"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}

/**
 * Dual-row kinetic gallery showcase: opposite-direction smooth stream combined with
 * GSAP ScrollTrigger horizontal parallax shift as the visitor scrolls past.
 */
export function GalleryPreviewSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1ParallaxRef = useRef<HTMLDivElement>(null);
  const row2ParallaxRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (row1ParallaxRef.current) {
        gsap.fromTo(
          row1ParallaxRef.current,
          { x: 24 },
          {
            x: -48,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }
      if (row2ParallaxRef.current) {
        gsap.fromTo(
          row2ParallaxRef.current,
          { x: -48 },
          {
            x: 24,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  if (!EVENT_CONFIG.visibility.showGallery) return null;

  const items = GALLERY_CONFIG.items;
  const rowA = [...items, ...items];
  const rowB = [...[...items].reverse(), ...[...items].reverse()];

  return (
    <section
      ref={sectionRef}
      className="surface-ivory-warm py-20 md:py-28 border-b border-[var(--border-light)] overflow-hidden"
    >
      <div className="container-editorial mb-10">
        <RevealText>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2
              className="font-display font-extrabold text-[var(--text-dark)]"
              style={{ fontSize: 'var(--text-h2)' }}
            >
              Inside The LaunchPad
            </h2>
            <Link
              to="/gallery"
              className="touch-target inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[var(--text-dark)] text-[var(--text-on-accent)] text-sm font-semibold hover:bg-[var(--brand-accent)] transition-colors shrink-0"
            >
              <Images className="w-4 h-4" aria-hidden="true" />
              <span>Open Full Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </RevealText>
      </div>

      <div className="gallery-stream-group space-y-5">
        <div className="w-full overflow-hidden">
          <div ref={row1ParallaxRef} className="w-max">
            <div
              className={`flex gap-5 px-4 ${
                reducedMotion ? 'overflow-x-auto max-w-[100vw]' : 'animate-gallery-left'
              }`}
            >
              {rowA.map((item, idx) => (
                <GalleryStreamCard key={`row1-${item.id}-${idx}`} item={item} />
              ))}
            </div>
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <div ref={row2ParallaxRef} className="w-max">
            <div
              className={`flex gap-5 px-4 ${
                reducedMotion ? 'overflow-x-auto max-w-[100vw]' : 'animate-gallery-right'
              }`}
            >
              {rowB.map((item, idx) => (
                <GalleryStreamCard key={`row2-${item.id}-${idx}`} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
