import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ChevronRight } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { RevealText } from '@/components/animations/RevealText';
import { useReducedMotionPreference } from '@/hooks/useMediaQuery';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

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
  const reducedMotion = useReducedMotionPreference();

  return (
    <section
      aria-label="About V-LaunchPad"
      className="surface-white py-20 md:py-24 border-b border-[var(--border-light)]"
    >
      <div className="container-editorial">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-5">
            <RevealText>
              <h2
                className="font-display font-extrabold text-[var(--text-dark)]"
                style={{ fontSize: 'var(--text-h2)' }}
              >
                Where campus ideas meet venture discipline
              </h2>
            </RevealText>
            <RevealText delay={0.08}>
              <p className="text-[var(--text-dark-muted)] leading-relaxed">
                {EVENT_CONFIG.description}
              </p>
              <div className="pt-4 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="touch-target inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[var(--text-dark)] text-[var(--text-on-accent)] text-sm font-semibold hover:bg-[var(--brand-accent)] transition-colors"
                >
                  <span>Read Full Overview</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/organisers"
                  className="touch-target inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[var(--border-light-strong)] text-[var(--text-dark)] text-sm font-semibold hover:bg-[var(--bg-stone)] transition-colors"
                >
                  <span>Meet the Organisers</span>
                </Link>
              </div>
            </RevealText>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-xl border border-[var(--border-light)] bg-[var(--bg-paper)] p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[var(--border-light)]">
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-dark)]">
                  Three-Stage Venture Trajectory
                </h3>
                <span className="text-xs font-medium text-[var(--text-dark-muted)]">
                  VSB, IIEC, V-TBIF at VIT-AP
                </span>
              </div>

              <div className="pt-6 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-2.5 md:gap-2">
                {PILLARS.map((pillar, idx) => (
                  <Fragment key={pillar.code}>
                    <motion.div
                      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: idx * 0.08, ease: EASE_OUT }}
                      className="group rounded-xl border border-[var(--border-light-strong)] bg-[var(--bg-white)] p-4 sm:p-5 flex flex-col justify-between gap-3 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-accent)]/60"
                    >
                      <div className="space-y-3">
                        {/* Internal stage track header */}
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-[var(--brand-accent)]/35 bg-[var(--brand-accent-soft)] font-mono-tech text-xs font-bold text-[var(--brand-accent)] transition-colors duration-200 group-hover:bg-[var(--brand-accent)] group-hover:text-[var(--text-on-accent)] shrink-0">
                            {pillar.code}
                          </span>
                          <span
                            aria-hidden="true"
                            className="h-[2px] flex-1 border-b border-dashed border-[var(--brand-accent)]/40"
                          />
                          <ChevronRight
                            className="w-3.5 h-3.5 text-[var(--brand-accent)]/70 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </div>

                        <h4 className="font-display font-bold text-lg text-[var(--text-dark)]">
                          {pillar.name}
                        </h4>
                        <p className="text-xs sm:text-sm text-[var(--text-dark-muted)] leading-relaxed">
                          {pillar.detail}
                        </p>
                      </div>
                    </motion.div>

                    {idx < PILLARS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="flex items-center justify-center py-0.5 md:py-0 md:px-0.5"
                      >
                        {/* Desktop horizontal track arrow */}
                        <div className="hidden md:flex items-center gap-0.5">
                          <span className="w-2.5 h-[2px] bg-[var(--brand-accent)]/45 rounded-full" />
                          <span className="w-7 h-7 rounded-full border border-[var(--brand-accent)]/40 bg-[var(--bg-white)] flex items-center justify-center text-[var(--brand-accent)]">
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                          <span className="w-2.5 h-[2px] bg-[var(--brand-accent)]/45 rounded-full" />
                        </div>

                        {/* Mobile vertical track arrow */}
                        <div className="flex md:hidden flex-col items-center gap-0.5">
                          <span className="w-[2px] h-2 bg-[var(--brand-accent)]/45 rounded-full" />
                          <span className="w-7 h-7 rounded-full border border-[var(--brand-accent)]/40 bg-[var(--bg-white)] flex items-center justify-center text-[var(--brand-accent)]">
                            <ArrowDown className="w-3.5 h-3.5" />
                          </span>
                          <span className="w-[2px] h-2 bg-[var(--brand-accent)]/45 rounded-full" />
                        </div>
                      </div>
                    )}
                  </Fragment>
                ))}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 pt-2 border-t border-[var(--border-light)]">
              <div className="space-y-2 pt-4">
                <h3 className="font-display font-bold text-lg text-[var(--text-dark)]">
                  {EVENT_CONFIG.organisers.primaryUnit}
                </h3>
                <p className="text-sm text-[var(--text-dark-muted)]">
                  Driving business strategy, financial rigour, and national entrepreneurship leadership at VIT-AP University.
                </p>
              </div>
              <div className="space-y-2 pt-4">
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
