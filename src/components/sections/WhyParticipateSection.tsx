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
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 list-none p-0 m-0">
          {EVENT_CONFIG.whyParticipate.map((item) => (
            <li key={item.id} className="card card-stone p-6 sm:p-8 min-h-[150px] flex items-end">
              <h3 className="h3">{item.title}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
