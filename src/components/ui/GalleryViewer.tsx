import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '@/data/gallery';

interface GalleryViewerProps {
  items: GalleryItem[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

/**
 * DESIGN.md §5.11: full-screen photo viewer. The photo grows out of its thumbnail
 * (shared layoutId). Esc, the close button or the backdrop closes it; arrow keys step;
 * focus stays inside and returns to the thumbnail on close (handled by the caller).
 */
export function GalleryViewer({ items, index, onIndexChange, onClose }: GalleryViewerProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[index];
  const step = (delta: number) => onIndexChange((index + delta + items.length) % items.length);

  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') onClose();
    else if (event.key === 'ArrowRight') step(1);
    else if (event.key === 'ArrowLeft') step(-1);
    else if (event.key === 'Tab') {
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button');
      if (!focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  const iconButton =
    'touch-target inline-flex items-center justify-center rounded-[var(--radius-sm)] bg-white/10 text-white hover:bg-white/20 transition-colors';

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${items.length}: ${item.title}`}
      onKeyDown={onKeyDown}
      className="fixed inset-0 z-[60] flex flex-col"
    >
      <motion.div
        className="absolute inset-0 bg-[var(--charcoal)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <div className="relative container-editorial flex items-center justify-between py-4 text-white">
        <p className="text-sm tabular">
          {index + 1} / {items.length}
          <span className="ml-3 opacity-70">{item.edition}</span>
        </p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close photo" className={iconButton}>
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
      <div className="relative flex-1 min-h-0 container-editorial flex items-center gap-3 pb-8 pointer-events-none">
        <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={`${iconButton} pointer-events-auto shrink-0`}>
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <motion.figure layoutId={`gallery-photo-${item.id}`} className="media flex-1 max-h-full aspect-[16/10] m-0 pointer-events-auto">
          <img src={item.src} alt={`${item.title}, ${item.edition}`} />
        </motion.figure>
        <button type="button" onClick={() => step(1)} aria-label="Next photo" className={`${iconButton} pointer-events-auto shrink-0`}>
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
