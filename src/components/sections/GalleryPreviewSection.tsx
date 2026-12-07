import { Link } from 'react-router-dom';
import { EVENT_CONFIG } from '@/data/event';
import { GALLERY_CONFIG } from '@/data/gallery';
import { SectionHead } from '@/components/ui/SectionHead';

export function GalleryPreviewSection() {
  if (!EVENT_CONFIG.visibility.showGallery) return null;

  return (
    <section className="panel">
      <div className="panel-inner">
        <SectionHead
          title="Inside the LaunchPad"
          actions={
            <Link to="/gallery" className="btn btn-ghost">
              Open the gallery
            </Link>
          }
        />
        <ul className="grid grid-cols-2 lg:grid-cols-3 gap-3 list-none p-0 m-0">
          {GALLERY_CONFIG.items.map((item) => (
            <li key={item.id}>
              <Link to="/gallery" className="block">
                <div className="media aspect-[16/10]">
                  <img src={item.src} alt={`${item.title}, ${item.edition}`} loading="lazy" decoding="async" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
