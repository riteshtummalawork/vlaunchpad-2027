import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { STARTUP_JOURNEY } from '@/data/competition';
import { RevealText } from '@/components/animations/RevealText';

export function StartupJourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STARTUP_JOURNEY[activeIndex];

  return (
    <section className="surface-ivory-warm py-20 md:py-28 border-b border-[var(--border-light)]">
      <div className="container-editorial space-y-12">
        <RevealText>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--brand-accent)]">
                Competition Architecture
              </p>
              <h2
                className="font-display font-extrabold text-[var(--text-dark)] mt-2"
                style={{ fontSize: 'var(--text-h2)' }}
              >
                The Six-Stage Startup Journey
              </h2>
            </div>
            <Link
              to="/competition"
              className="touch-target inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-dark)] hover:text-[var(--brand-accent)] transition-colors"
            >
              <span>Explore Competition &amp; Tracks</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </RevealText>

        {/* Interactive Stage Selector + Inspector */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-2.5" role="tablist" aria-label="Startup Journey Stages">
            {STARTUP_JOURNEY.map((stage, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`touch-target w-full text-left px-4 py-3.5 rounded-xl border transition-all flex items-center justify-between gap-4 ${
                    selected
                      ? 'bg-[var(--text-dark)] text-white border-[var(--text-dark)] shadow-lg'
                      : 'bg-white text-[var(--text-dark)] border-[var(--border-light)] hover:border-[var(--border-light-strong)]'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`font-mono-tech text-xs px-2 py-1 rounded ${
                        selected
                          ? 'bg-[var(--brand-accent)] text-white'
                          : 'bg-[var(--bg-ivory)] text-[var(--text-dark-muted)]'
                      }`}
                    >
                      0{stage.step}
                    </span>
                    <span className="font-display font-bold text-base">{stage.title}</span>
                  </div>
                  <span
                    className={`font-mono-tech text-[10px] uppercase tracking-wider ${
                      selected ? 'text-[var(--brand-gold)]' : 'text-[var(--text-dark-muted)]'
                    }`}
                  >
                    {stage.phase}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="lg:col-span-7 rounded-2xl bg-[#0D0F14] text-white p-7 sm:p-10 flex flex-col justify-between border border-[var(--border-dark)]"
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-dark)] pb-4">
                <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--brand-accent)]">
                  {current.code} · {current.phase}
                </span>
                <span className="font-mono-tech text-xs px-3 py-1 rounded-full border border-[var(--border-dark-strong)] text-[var(--brand-gold)]">
                  {current.dateStatus}
                </span>
              </div>

              <h3 className="font-display font-extrabold text-2xl sm:text-4xl text-white">
                {current.title}
              </h3>

              <p className="text-[var(--text-light-muted)] text-base sm:text-lg leading-relaxed">
                {current.summary}
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-[var(--border-dark)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--text-light-muted)]">
                  Stage Output
                </div>
                <div className="text-sm font-semibold text-white mt-1">{current.deliverable}</div>
              </div>
              <Link
                to="/eligibility"
                className="touch-target inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[var(--brand-gold)] hover:text-white transition-colors"
              >
                <span>Check Eligibility &amp; Rules</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
