import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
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

function ChevronBackdrop({ index }: { index: number }) {
  // Desktop chevron geometry inside 220x230 space with non-scaling stroke for razor-sharp uniform lines
  const points =
    index === 0
      ? '2,2 196,2 218,115 196,228 2,228'
      : index === 1
        ? '2,2 196,2 218,115 196,228 2,228 24,115'
        : '2,2 218,2 218,228 2,228 24,115';

  return (
    <svg
      viewBox="0 0 220 230"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="hidden md:block absolute inset-0 w-full h-full pointer-events-none"
    >
      <polygon
        points={points}
        fill="var(--bg-white)"
        stroke="var(--brand-accent)"
        strokeOpacity="0.65"
        strokeWidth="2"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="transition-[stroke-opacity,fill] duration-200 group-hover:[stroke-opacity:1]"
      />
    </svg>
  );
}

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

              <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-1.5 items-stretch">
                {PILLARS.map((pillar, idx) => {
                  const desktopPadClass =
                    idx === 0
                      ? 'md:pl-5 md:pr-8'
                      : idx === 1
                        ? 'md:pl-9 md:pr-8'
                        : 'md:pl-9 md:pr-5';

                  return (
                    <div key={pillar.code} className="flex flex-col">
                      <motion.div
                        initial={reducedMotion ? false : { opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.35, delay: idx * 0.08, ease: EASE_OUT }}
                        className={`group relative flex-1 rounded-xl md:rounded-none border md:border-0 border-[var(--brand-accent)]/45 bg-[var(--bg-white)] md:bg-transparent p-5 ${desktopPadClass} md:py-6 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5`}
                      >
                        <ChevronBackdrop index={idx} />

                        <div className="relative z-10 space-y-2">
                          <span className="font-mono-tech text-xs font-semibold text-[var(--brand-accent)]">
                            {pillar.code}
                          </span>
                          <h4 className="font-display font-bold text-lg text-[var(--text-dark)]">
                            {pillar.name}
                          </h4>
                          <p className="text-xs sm:text-sm text-[var(--text-dark-muted)] leading-relaxed">
                            {pillar.detail}
                          </p>
                        </div>
                      </motion.div>

                      {idx < PILLARS.length - 1 && (
                        <div aria-hidden="true" className="flex md:hidden justify-center pt-2">
                          <span className="w-7 h-7 rounded-full border border-[var(--brand-accent)]/45 bg-[var(--bg-white)] flex items-center justify-center text-[var(--brand-accent)]">
                            <ArrowDown className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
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
