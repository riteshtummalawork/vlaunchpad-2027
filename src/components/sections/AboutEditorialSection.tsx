import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { RevealText } from '@/components/animations/RevealText';

const PILLARS = [
  {
    code: '01',
    name: 'Ideate',
    detail: 'Transform campus insights and research breakthroughs into structured, problem-first venture theses.',
  },
  {
    code: '02',
    name: 'Validate',
    detail: 'Stress-test unit economics, user discovery, and technical viability through practitioner mentor clinics.',
  },
  {
    code: '03',
    name: 'Launch',
    detail: 'Step onto a national pitching stage in Amaravati before industry jury leaders, angels, and incubators.',
  },
];

export function AboutEditorialSection() {
  return (
    <section className="surface-ivory py-20 md:py-28 border-b border-[var(--border-light)]">
      <div className="container-editorial">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-5">
            <RevealText>
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--brand-accent)]">
                About The Summit
              </p>
              <h2
                className="font-display font-extrabold text-[var(--text-dark)] mt-3"
                style={{ fontSize: 'var(--text-h2)' }}
              >
                Where campus ideas meet{' '}
                <span className="font-serif-accent font-normal text-[var(--brand-accent)]">
                  venture discipline.
                </span>
              </h2>
            </RevealText>
            <RevealText delay={0.08}>
              <p className="text-[var(--text-dark-muted)] leading-relaxed">
                {EVENT_CONFIG.description}
              </p>
              <div className="pt-4 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="touch-target inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[var(--text-dark)] text-white text-sm font-semibold hover:bg-[var(--brand-accent)] transition-colors"
                >
                  <span>Read Full Overview</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/organisers"
                  className="touch-target inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[var(--border-light-strong)] text-[var(--text-dark)] text-sm font-semibold hover:border-[var(--text-dark)] transition-colors"
                >
                  <span>Meet the Organisers</span>
                </Link>
              </div>
            </RevealText>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-xl overflow-hidden border border-[var(--border-light)] bg-[#0C0E13] p-6 sm:p-8 text-white">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[var(--border-dark)]">
                <div>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--brand-gold)]">
                    Official Visual Narrative
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl mt-1">
                    Three-Stage Venture Trajectory
                  </h3>
                </div>
                <span className="font-mono-tech text-xs text-[var(--text-light-muted)]">
                  VSB × IIEC · VIT-AP
                </span>
              </div>

              <div className="grid gap-6 sm:grid-cols-3 pt-6">
                {PILLARS.map((pillar) => (
                  <div key={pillar.code} className="space-y-2.5 border-l border-[var(--border-dark-strong)] pl-4">
                    <span className="font-mono-tech text-xs text-[var(--brand-accent)]">
                      {pillar.code}
                    </span>
                    <h4 className="font-display font-bold text-lg text-white">{pillar.name}</h4>
                    <p className="text-xs sm:text-sm text-[var(--text-light-muted)] leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="p-6 rounded-xl border border-[var(--border-light)] bg-white space-y-2.5">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--brand-accent)]">
                  Host &amp; Academic Unit
                </span>
                <h3 className="font-display font-bold text-lg text-[var(--text-dark)]">
                  {EVENT_CONFIG.organisers.primaryUnit}
                </h3>
                <p className="text-sm text-[var(--text-dark-muted)]">
                  Driving business strategy, financial rigour, and national entrepreneurship leadership at VIT-AP University.
                </p>
              </div>
              <div className="p-6 rounded-xl border border-[var(--border-light)] bg-white space-y-2.5">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--brand-gold)]">
                  Incubation Engine
                </span>
                <h3 className="font-display font-bold text-lg text-[var(--text-dark)]">
                  {EVENT_CONFIG.organisers.coHostUnit} &amp; V-TBIF
                </h3>
                <p className="text-sm text-[var(--text-dark-muted)]">
                  Enabling prototype translation, patent awareness, and early-stage venture incubation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
