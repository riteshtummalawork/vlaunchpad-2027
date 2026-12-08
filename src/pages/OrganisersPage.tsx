import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, GraduationCap, Lightbulb } from 'lucide-react';
import { EVENT_CONFIG } from '@/data/event';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';

const ORGANISER_UNITS = [
  {
    id: 'vitap',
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
    icon: Building2,
    eyebrow: 'Academic Host Unit',
    name: 'VIT-AP School of Business (VSB)',
    location: 'Management & Venture Leadership',
    summary:
      'VIT-AP School of Business anchors V-LaunchPad business-plan rigour, financial viability frameworks, and industry leadership dialogues.',
    website: 'https://vitap.ac.in',
  },
  {
    id: 'iiec',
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
    icon: Building2,
    eyebrow: 'Technology Business Incubator',
    name: 'VIT-AP Technology Business Incubation Foundation (V-TBIF)',
    location: 'Innovation, Incubation, Entrepreneurship',
    summary:
      'V-TBIF supports early-stage startups with institutional incubation pathways, venture advisory, and technology commercialisation infrastructure.',
    website: 'https://vitap.ac.in',
  },
];

export default function OrganisersPage() {
  usePageMeta({
    title: 'About the Organisers',
    description:
      'Learn about VIT-AP University, VIT-AP School of Business (VSB), IIEC, and V-TBIF.',
    path: '/organisers',
  });

  return (
    <>
      <PageHeader
        title="About the Organisers"
        subtitle="V-LaunchPad 2027 is powered by the academic rigour of VIT-AP School of Business and the venture-building ecosystem of IIEC and V-TBIF at VIT-AP University."
        breadcrumbLabel="Organisers"
      />

      <section className="surface-paper py-[var(--section-y)] border-b border-[var(--border-light)]">
        <div className="container-editorial space-y-8">
          {ORGANISER_UNITS.map((unit, idx) => {
            const Icon = unit.icon;
            return (
              <article
                key={unit.id}
                className="rounded-[var(--radius-md)] border border-[var(--border-light)] bg-[var(--bg-white)] p-7 sm:p-10 grid gap-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-4 space-y-4">
                  <div className="w-12 h-12 rounded-[var(--radius-md)] bg-[var(--brand-accent-soft)] flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[var(--brand-accent)]" aria-hidden="true" />
                  </div>
                  <div className="text-xs font-semibold text-[var(--brand-accent)]">
                    0{idx + 1} ({unit.eyebrow})
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-3">
                  <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[var(--text-dark)]">
                    {unit.name}
                  </h2>
                  <p className="text-xs text-[var(--text-dark-muted)]">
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

      <section className="surface-stone py-16">
        <div className="container-editorial flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-[var(--brand-gold)]">
              Campus Venue
            </p>
            <p className="text-[var(--text-dark)] font-semibold mt-1">
              {EVENT_CONFIG.venue.addressLine}, {EVENT_CONFIG.venue.city}, {EVENT_CONFIG.venue.state}{' '}
              {EVENT_CONFIG.venue.postalCode}
            </p>
          </div>
          <Link
            to="/team"
            className="touch-target inline-flex items-center px-5 py-3 rounded-md bg-[var(--brand-accent)] text-[var(--text-on-accent)] text-sm font-semibold hover:bg-[var(--brand-accent-hover)] transition-colors"
          >
            Meet the Organising Committee
          </Link>
        </div>
      </section>
    </>
  );
}
