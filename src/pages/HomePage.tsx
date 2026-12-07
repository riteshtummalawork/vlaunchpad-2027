import { useMemo } from 'react';
import { EVENT_CONFIG } from '@/data/event';
import { LINKS_CONFIG } from '@/data/links';
import { usePageMeta } from '@/utils/seo';
import { HeroSection } from '@/components/sections/HeroSection';
import { CountdownBand } from '@/components/sections/CountdownBand';
import { AboutEditorialSection } from '@/components/sections/AboutEditorialSection';
import { StatsSection } from '@/components/sections/StatsSection';
import { StartupJourneySection } from '@/components/sections/StartupJourneySection';
import { WhyParticipateSection } from '@/components/sections/WhyParticipateSection';
import { PreviousEditionsPreview } from '@/components/sections/PreviousEditionsPreview';
import { SpeakersPreviewSection } from '@/components/sections/SpeakersPreviewSection';
import { SponsorsShowcaseSection } from '@/components/sections/SponsorsShowcaseSection';
import { GalleryPreviewSection } from '@/components/sections/GalleryPreviewSection';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export default function HomePage() {
  const structuredData = useMemo(() => {
    const base: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: `${EVENT_CONFIG.name} — ${EVENT_CONFIG.editionLabel}`,
      description: EVENT_CONFIG.description,
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      eventStatus: 'https://schema.org/EventScheduled',
      url: LINKS_CONFIG.siteBaseUrl,
      location: {
        '@type': 'Place',
        name: EVENT_CONFIG.venue.name,
        address: {
          '@type': 'PostalAddress',
          streetAddress: EVENT_CONFIG.venue.addressLine,
          addressLocality: EVENT_CONFIG.venue.city,
          addressRegion: EVENT_CONFIG.venue.state,
          postalCode: EVENT_CONFIG.venue.postalCode,
          addressCountry: 'IN',
        },
      },
      organizer: {
        '@type': 'Organization',
        name: `${EVENT_CONFIG.organisers.host} — ${EVENT_CONFIG.organisers.primaryUnit} & ${EVENT_CONFIG.organisers.coHostUnit}`,
        url: 'https://vitap.ac.in',
      },
    };
    if (EVENT_CONFIG.eventDateISO) {
      base.startDate = EVENT_CONFIG.eventDateISO;
    }
    return base;
  }, []);

  usePageMeta({
    title: `${EVENT_CONFIG.name} — ${EVENT_CONFIG.editionLabel} | ${EVENT_CONFIG.organisers.host}`,
    description: EVENT_CONFIG.description,
    path: '/',
    structuredData,
  });

  return (
    <div className="panel-stack pt-[calc(var(--nav-height)+var(--frame))]">
      <HeroSection />
      <CountdownBand />
      <AboutEditorialSection />
      <StatsSection />
      <StartupJourneySection />
      <WhyParticipateSection />
      <PreviousEditionsPreview />
      <SpeakersPreviewSection />
      <SponsorsShowcaseSection />
      <GalleryPreviewSection />
      <FinalCtaSection />
    </div>
  );
}
