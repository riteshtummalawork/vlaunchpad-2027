import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, GraduationCap, Lightbulb } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';

const ORGANISER_UNITS = [
  {
    id: 'vitap',
    logo: 'vitap' as const,
    icon: GraduationCap,
    eyebrow: 'Host Institution',
    name: 'VIT-AP University',
    location: 'Amaravati, Andhra Pradesh',
    summary:
      'Located in Amaravati, VIT-AP University fosters interdisciplinary engineering, management, sciences, and innovation-driven entrepreneurship across a national student community.',
    website: 'https://vitap.ac.in',
  },
  {
    id: 'vsb',
    logo: 'vsb' as const,
    icon: Building2,
    eyebrow: 'Academic Host Unit',
    name: 'VIT-AP School of Business (VSB)',
    location: 'Management & Venture Leadership',
    summary:
      'VIT-AP School of Business anchors V-LaunchPad’s business-plan rigour, financial viability frameworks, and industry leadership dialogues.',
    website: 'https://vitap.ac.in',
  },
  {
    id: 'iiec',
    logo: 'iiec' as const,
    icon: Lightbulb,
    eyebrow: 'Innovation & Entrepreneurship Co-Host',
    name: 'Innovation, Incubation and Entrepreneurship Cell (IIEC)',
    location: 'Prototype & Student Venture Ecosystem',
    summary:
      'IIEC empowers student innovators with prototyping guidance, IP awareness, startup clinics, and campus entrepreneurship leadership.',
    website: 'https://vitap.ac.in',
  },
  {
    id: 'vtbif',
    logo: 'vtbif' as const,
    icon: Building2,
    eyebrow: 'Technology Business Incubator',
    name: 'VIT-AP Technology Business Incubation Foundation (V-TBIF)',
    location: 'Innovation • Incubation • Entrepreneurship',
    summary:
      'V-TBIF supports early-stage startups with institutional incubation pathways, venture advisory, and technology commercialisation infrastructure.',
    website: 'https://vitap.ac.in',
  },
];

export default function OrganisersPage() {
  usePageMeta({
    title: 'About the Organisers',
    description:
      'Learn about VIT-AP University, VIT-AP School of Business (VSB), and the Innovation, Incubation and Entrepreneurship Cell (IIEC).',
    path: '/organisers',
  });

  return (
    <>
      <PageHeader
        eyebrow="Institutional Stewardship"
        title="About the"
        italicWord="Organisers"
        subtitle="V-LaunchPad 2027 is powered by the academic rigour of VIT-AP School of Business and the venture-building ecosystem of IIEC at VIT-AP University."
        breadcrumbLabel="Organisers"
      />

      <section className="surface-ivory py-20 md:py-28 border-b border-[var(--border-light)]">
        <div className="container-editorial space-y-8">
          {ORGANISER_UNITS.map((unit, idx) => {
            const Icon = unit.icon;
            return (
              <article
                key={unit.id}
                className="rounded-2xl border border-[var(--border-light)] bg-white p-7 sm:p-10 grid gap-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-4 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[var(--brand-accent-soft)] flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[var(--brand-accent)]" aria-hidden="true" />
                  </div>
                  <div className="font-mono-tech text-xs uppercase tracking-widest text-[var(--brand-accent)]">
                    0{idx + 1} · {unit.eyebrow}
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-3">
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text-dark)]">
                    {unit.name}
                  </h2>
                  <p className="font-mono-tech text-xs text-[var(--text-dark-muted)]">
                    {unit.location}
                  </p>
                  <p className="text-[var(--text-dark-muted)] leading-relaxed text-base">
                    {unit.summary}
                  </p>
                  <div className="pt-2">
                    <a
                      href={unit.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="touch-target inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-accent)] hover:underline"
                    >
                      <span>Visit VIT-AP Official Website</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="surface-charcoal py-16">
        <div className="container-editorial flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[var(--brand-gold)]">
              Campus Venue
            </p>
            <p className="text-white font-semibold mt-1">
              {EVENT_CONFIG.venue.addressLine}, {EVENT_CONFIG.venue.city}, {EVENT_CONFIG.venue.state}{' '}
              {EVENT_CONFIG.venue.postalCode}
            </p>
          </div>
          <Link
            to="/team"
            className="touch-target inline-flex items-center px-5 py-3 rounded-md bg-[var(--brand-accent)] text-white text-sm font-semibold hover:bg-[var(--brand-accent-hover)] transition-colors"
          >
            Meet the Organising Committee
          </Link>
        </div>
      </section>
    </>
  );
}
