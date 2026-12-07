import { Link } from 'react-router-dom';
import { EVENT_CONFIG } from '@/data/event';
import { GALLERY_CONFIG } from '@/data/gallery';
import { SectionHead } from '@/components/ui/SectionHead';

export function GalleryPreviewSection() {
  if (!EVENT_CONFIG.visibility.showGallery) return null;

  return (
    <section className="surface-paper section-pad border-b-2 border-[var(--ink)]">
      <div className="container-editorial">
        <SectionHead
          label="Gallery"
          title="Inside the LaunchPad"
          actions={
            <Link to="/gallery" className="btn btn-outline">
              Open full gallery
            </Link>
          }
        />

        <ul className="rule-grid grid-cols-2 lg:grid-cols-3 list-none p-0 m-0">
          {GALLERY_CONFIG.items.map((item) => (
            <li key={item.id}>
              <Link to="/gallery" className="group block">
                <div className="aspect-[3/2] overflow-hidden bg-[var(--stone)] border-b border-[var(--ink)]">
                  <img src={item.src} alt={item.title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                </div>
                <div className="p-4 group-hover:bg-[var(--ink)] group-hover:text-[var(--paper)]">
                  <p className="text-sm text-[var(--muted)] group-hover:text-[var(--paper)] truncate">
                    {item.edition}, {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-lg truncate">{item.title}</h3>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
