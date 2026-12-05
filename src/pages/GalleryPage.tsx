import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Play, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_CONFIG,
  GALLERY_EDITIONS,
  type GalleryItem,
} from '@/data/gallery';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';

export default function GalleryPage() {
  const [editionFilter, setEditionFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  usePageMeta({
    title: 'Gallery',
    description:
      'Editorial photography and highlight moments across editions of V-LaunchPad at VIT-AP University.',
    path: '/gallery',
  });

  const filteredItems: GalleryItem[] = GALLERY_CONFIG.items.filter((item) => {
    const matchEd = editionFilter === 'All' || item.edition === editionFilter;
    const matchCat = categoryFilter === 'All' || item.category === categoryFilter;
    return matchEd && matchCat;
  });

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  const goPrev = () => {
    if (lightboxIndex === null || filteredItems.length === 0) return;
    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  const goNext = () => {
    if (lightboxIndex === null || filteredItems.length === 0) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => closeBtnRef.current?.focus(), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  return (
    <>
      <PageHeader
        eyebrow="Editorial Archive"
        title="Event"
        italicWord="Gallery"
        subtitle={GALLERY_CONFIG.notice}
        breadcrumbLabel="Gallery"
      />

      <section className="surface-ivory py-16 md:py-24">
        <div className="container-editorial space-y-10">
          {/* Dual Filter Bar */}
          <div className="rounded-2xl border border-[var(--border-light)] bg-white p-5 sm:p-6 space-y-5">
            <div className="space-y-2">
              <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--text-dark-muted)]">
                Filter by Edition
              </span>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery by edition">
                {GALLERY_EDITIONS.map((ed) => (
                  <button
                    key={ed}
                    type="button"
                    onClick={() => {
                      setEditionFilter(ed);
                      setLightboxIndex(null);
                    }}
                    className={`touch-target px-3.5 py-2 rounded-lg text-xs font-mono-tech transition-colors ${
                      editionFilter === ed
                        ? 'bg-[#0C0E13] text-white'
                        : 'bg-[var(--bg-ivory)] text-[var(--text-dark)] hover:bg-[var(--bg-ivory-warm)]'
                    }`}
                  >
                    {ed}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-3 border-t border-[var(--border-light)]">
              <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--text-dark-muted)]">
                Filter by Category
              </span>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">
                {GALLERY_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategoryFilter(cat);
                      setLightboxIndex(null);
                    }}
                    className={`touch-target px-3.5 py-2 rounded-lg text-xs font-mono-tech transition-colors ${
                      categoryFilter === cat
                        ? 'bg-[var(--brand-accent)] text-white'
                        : 'bg-[var(--bg-ivory)] text-[var(--text-dark)] hover:bg-[var(--bg-ivory-warm)]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Responsive Masonry Grid */}
          {filteredItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--border-light-strong)] bg-white p-12 text-center space-y-3">
              <p className="font-display font-bold text-xl text-[var(--text-dark)]">
                No media uploaded for this filter yet
              </p>
              <p className="text-sm text-[var(--text-dark-muted)]">
                Official photography for {editionFilter} · {categoryFilter} will appear once added to public/assets/gallery/.
              </p>
              <button
                type="button"
                onClick={() => {
                  setEditionFilter('All');
                  setCategoryFilter('All');
                }}
                className="touch-target px-4 py-2 rounded-md bg-[#0C0E13] text-white text-xs font-mono-tech uppercase tracking-wider"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="columns-2 sm:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
              {filteredItems.map((item, idx) => (
                <article
                  key={item.id}
                  className="break-inside-avoid rounded-xl overflow-hidden border border-[var(--border-light)] bg-[#0C0E13] text-white"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Open ${item.title} in fullscreen viewer`}
                    className="group relative w-full text-left block focus-visible:outline-none"
                  >
                    <div
                      className={`relative overflow-hidden ${
                        item.src.includes('vitap') || item.src.includes('vtbif')
                          ? 'bg-white p-4'
                          : 'bg-[#08090C]'
                      }`}
                    >
                      {item.mediaType === 'video' ? (
                        <div className="aspect-video flex items-center justify-center bg-black">
                          <Play className="w-8 h-8 text-white" aria-hidden="true" />
                        </div>
                      ) : (
                        <img
                          src={item.src}
                          alt={item.title}
                          loading="lazy"
                          className={`w-full h-auto group-hover:scale-[1.02] transition-transform duration-500 ${
                            item.src.includes('logos/') ? 'object-contain max-h-40 mx-auto p-2' : 'object-cover'
                          }`}
                        />
                      )}
                      <span className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/70 text-white flex items-center justify-center opacity-85 group-hover:opacity-100">
                        <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="p-3.5">
                      <div className="font-mono-tech text-[9px] uppercase tracking-widest text-[var(--brand-gold)] truncate">
                        {item.edition} · {item.category}
                      </div>
                      <h2 className="font-display font-bold text-sm text-white mt-1 truncate">
                        {item.title}
                      </h2>
                      <p className="text-[11px] text-[var(--text-light-muted)] mt-1 leading-snug line-clamp-2">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Fullscreen Accessible Lightbox with Touch Swipe & Keyboard Nav */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-[130] bg-black/95 flex flex-col justify-between p-4 sm:p-8"
          onTouchStart={(e) => {
            touchStartX.current = e.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            if (delta > 50) goPrev();
            if (delta < -50) goNext();
            touchStartX.current = null;
          }}
        >
          <div className="flex items-center justify-between gap-4">
            <div className="font-mono-tech text-xs text-[var(--brand-gold)]">
              {(lightboxIndex ?? 0) + 1} / {filteredItems.length} · {activeItem.edition}
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="touch-target inline-flex items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/15"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center gap-4 my-4 min-h-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="hidden sm:inline-flex touch-target items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/15 shrink-0"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="max-w-5xl max-h-[72dvh] flex items-center justify-center overflow-hidden rounded-xl">
              {activeItem.mediaType === 'video' ? (
                <video
                  src={activeItem.src}
                  controls
                  className="max-h-[70dvh] w-auto rounded-xl"
                />
              ) : (
                <img
                  src={activeItem.src}
                  alt={activeItem.title}
                  className="max-h-[70dvh] w-auto object-contain rounded-xl"
                />
              )}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="hidden sm:inline-flex touch-target items-center justify-center rounded-full border border-white/25 text-white hover:bg-white/15 shrink-0"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="text-center max-w-2xl mx-auto space-y-1">
            <h3 className="font-display font-bold text-lg text-white">{activeItem.title}</h3>
            <p className="text-xs sm:text-sm text-[var(--text-light-muted)]">{activeItem.caption}</p>
          </div>
        </div>
      )}
    </>
  );
}
