import { EVENT_CONFIG } from '@/data/event';
import { LINKS_CONFIG } from '@/data/links';
import { usePageMeta } from '@/utils/seo';
import { PageHeader } from '@/components/ui/PageHeader';

export default function PrivacyPage() {
  usePageMeta({
    title: 'Privacy Policy',
    description:
      'Privacy and static-site data notice for the official V-LaunchPad 2027 website.',
    path: '/privacy',
  });

  return (
    <>
      <PageHeader
        eyebrow="Legal & Compliance"
        title="Privacy"
        italicWord="Policy"
        subtitle="Transparency on how this official static website operates and handles external registration links."
        breadcrumbLabel="Privacy Policy"
      />

      <section className="surface-ivory py-20 md:py-24">
        <div className="container-editorial max-w-3xl space-y-8 text-[var(--text-dark-muted)] leading-relaxed">
          <div className="space-y-3">
            <h2 className="font-display font-bold text-2xl text-[var(--text-dark)]">
              1. Static Architecture &amp; Zero Tracking Cookies
            </h2>
            <p>
              The official website for {EVENT_CONFIG.name} ({EVENT_CONFIG.editionLabel}) is a purely static web application. It does not set advertising cookies, run third-party behavioural trackers, or store personal form submissions in local databases.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display font-bold text-2xl text-[var(--text-dark)]">
              2. External Registration Portals
            </h2>
            <p>
              When event registrations open, participants are directed to an official university-approved external registration form or portal. Data submitted on that external platform is governed by VIT-AP University’s event administration policies and the respective portal’s terms.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display font-bold text-2xl text-[var(--text-dark)]">
              3. Institutional Contact &amp; Updates
            </h2>
            <p>
              For questions regarding participant data, photography permissions, or official corrections, contact the organising committee at{' '}
              <span className="font-semibold text-[var(--text-dark)]">
                {LINKS_CONFIG.contact.officialEmail}
              </span>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
