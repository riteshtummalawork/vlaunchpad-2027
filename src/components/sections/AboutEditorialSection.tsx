import { Link } from 'react-router-dom';
import { EVENT_CONFIG } from '@/data/event';
import { SectionHead } from '@/components/ui/SectionHead';

/* Ideate, validate, launch is a real sequence, so it keeps its numbers. */
const PILLARS = [
  { code: '1', name: 'Ideate' },
  { code: '2', name: 'Validate' },
  { code: '3', name: 'Launch' },
];

export function AboutEditorialSection() {
  return (
    <section aria-label="About V-LaunchPad" className="surface-paper section-pad border-b-2 border-[var(--ink)]">
      <div className="container-editorial">
        <SectionHead
          label="About"
          title="Where campus ideas meet venture discipline"
          intro={<p>{EVENT_CONFIG.description}</p>}
          actions={
            <>
              <Link to="/about" className="btn btn-primary">
                Read full overview
              </Link>
              <Link to="/organisers" className="btn btn-outline">
                Meet the organisers
              </Link>
            </>
          }
        />

        <div className="rule-grid sm:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div key={pillar.code} className="p-6 sm:p-8">
              <span className="block font-display text-[var(--accent)] text-2xl tabular">{pillar.code}</span>
              <h3 className="mt-8 font-display text-[var(--ink)]" style={{ fontSize: 'var(--text-h2)' }}>
                {pillar.name}
              </h3>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 border-x-2 border-b-2 border-[var(--ink)]">
          <div className="p-6 sm:p-8 sm:border-r border-[var(--ink)]">
            <h3 className="font-display text-[var(--ink)]" style={{ fontSize: 'var(--text-h3)' }}>
              {EVENT_CONFIG.organisers.primaryUnit}
            </h3>
            <p className="mt-3 text-[var(--muted)] max-w-[48ch]">
              Driving business strategy, financial rigour, and national entrepreneurship leadership at VIT-AP University.
            </p>
          </div>
          <div className="p-6 sm:p-8 border-t sm:border-t-0 border-[var(--ink)]">
            <h3 className="font-display text-[var(--ink)]" style={{ fontSize: 'var(--text-h3)' }}>
              {EVENT_CONFIG.organisers.coHostUnit} &amp; V-TBIF
            </h3>
            <p className="mt-3 text-[var(--muted)] max-w-[48ch]">
              Enabling prototype translation, patent awareness, and early-stage venture incubation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
