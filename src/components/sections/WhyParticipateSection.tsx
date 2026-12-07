import { Link } from 'react-router-dom';
import { EVENT_CONFIG } from '@/data/event';
import { SectionHead } from '@/components/ui/SectionHead';

export function WhyParticipateSection() {
  return (
    <section className="panel">
      <div className="panel-inner">
        <SectionHead
          title="Built for serious student founders"
          intro={<p>Mentorship, prototype rigour and national visibility at every stage.</p>}
          actions={
            <Link to="/competition" className="btn btn-ghost">
              What you get
            </Link>
          }
        />
        <ul className="grid md:grid-cols-2 md:gap-x-10 list-none p-0 m-0 border-t border-[var(--rule)]">
          {EVENT_CONFIG.whyParticipate.map((item) => (
            <li key={item.id} className="list-line py-5 md:py-6 border-b border-[var(--rule)]">
              {item.title}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
