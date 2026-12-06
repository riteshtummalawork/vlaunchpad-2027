export interface EventStat {
  id: string;
  label: string;
  value: number | null;
  suffix?: string;
  displayFallback: string;
  scope: 'historical' | 'edition-2027';
  note: string;
}

export interface EventVisibilityConfig {
  showCountdown: boolean;
  showSpeakers: boolean;
  showMentors: boolean;
  showSponsors: boolean;
  showTeamMembers: boolean;
  showGallery: boolean;
  showPrizeAmounts: boolean;
}

export interface EventConfig {
  name: string;
  shortName: string;
  year: number;
  editionNumber: number;
  editionLabel: string;
  tagline: string;
  experienceTitle: string;
  subtitle: string;
  description: string;
  /**
   * ISO-8601 date string (e.g. "2027-04-17T09:00:00+05:30") when confirmed.
   * Keep null until officially announced so the site renders "Coming Soon".
   */
  eventDateISO: string | null;
  eventDateDisplay: string;
  venue: {
    name: string;
    campus: string;
    addressLine: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    mapQuery: string;
  };
  organisers: {
    host: string;
    primaryUnit: string;
    coHostUnit: string;
  };
  visibility: EventVisibilityConfig;
  stats: EventStat[];
  whyParticipate: Array<{
    id: string;
    index: string;
    title: string;
    status: 'Confirmed Format' | 'Subject to Confirmation';
    description: string;
  }>;
}

export const EVENT_CONFIG: EventConfig = {
  name: 'V-LaunchPad 2027',
  shortName: 'V-LaunchPad',
  year: 2027,
  editionNumber: 6,
  editionLabel: '6th Edition',
  tagline: 'Ideate, Validate, Launch',
  experienceTitle: 'The Launch Experience',
  subtitle:
    'The flagship national-level entrepreneurship summit and startup pitching competition of VIT-AP University.',
  description:
    'Hosted jointly by VIT-AP School of Business and the Innovation, Incubation and Entrepreneurship Cell (IIEC), V-LaunchPad brings together student innovators, early-stage founders, industry mentors, and investors on one launchpad.',
  eventDateISO: '2027-03-18T10:00:00+05:30',
  eventDateDisplay: 'March 18, 2027, 10:00 AM IST',
  venue: {
    name: 'VIT-AP University Campus',
    campus: 'Inavolu, Beside AP Secretariat',
    addressLine: 'VIT-AP University, Inavolu, Beside AP Secretariat',
    city: 'Amaravati',
    state: 'Andhra Pradesh',
    postalCode: '522237',
    country: 'India',
    mapQuery: 'VIT-AP University, Amaravati, Andhra Pradesh 522237',
  },
  organisers: {
    host: 'VIT-AP University',
    primaryUnit: 'VIT-AP School of Business (VSB)',
    coHostUnit: 'Innovation, Incubation and Entrepreneurship Cell (IIEC)',
  },
  visibility: {
    showCountdown: true,
    showSpeakers: true,
    showMentors: true,
    showSponsors: true,
    showTeamMembers: true,
    showGallery: true,
    showPrizeAmounts: false,
  },
  stats: [
    {
      id: 'editions-completed',
      label: 'Editions Completed',
      value: 5,
      suffix: '',
      displayFallback: '5',
      scope: 'historical',
      note: 'Editions 1 through 5 hosted by VIT-AP University (2022–2026)',
    },
    {
      id: 'edition5-registrations',
      label: '5th Edition Registrations',
      value: 600,
      suffix: '+',
      displayFallback: '600+',
      scope: 'historical',
      note: 'Verified registration milestone recorded in V-LaunchPad 2026 (5th Edition)',
    },
    {
      id: 'institutions-2026',
      label: 'National Representation',
      value: null,
      displayFallback: 'IITs, IIMs & NITs+',
      scope: 'historical',
      note: 'Teams from premier national institutions participated in recent editions',
    },
    {
      id: 'edition6-participants',
      label: '2027 Cohort & Teams',
      value: null,
      displayFallback: 'Opening Soon',
      scope: 'edition-2027',
      note: '2027 edition cohort metrics will update after registrations open',
    },
    {
      id: 'edition6-mentors',
      label: '2027 Investors & Jury',
      value: null,
      displayFallback: 'To Be Announced',
      scope: 'edition-2027',
      note: '2027 jury and investor panel currently being finalised',
    },
    {
      id: 'edition6-prize',
      label: '2027 Prize Pool',
      value: null,
      displayFallback: 'To Be Announced',
      scope: 'edition-2027',
      note: 'Official 2027 cash awards & incubation pool pending announcement',
    },
  ],
  whyParticipate: [
    {
      id: 'mentorship',
      index: '01',
      title: 'Dedicated Startup Mentorship',
      status: 'Confirmed Format',
      description:
        'Shortlisted teams work with domain practitioners, business faculty, and startup founders to sharpen business models, unit economics, and product-market fit.',
    },
    {
      id: 'investor-exposure',
      index: '02',
      title: 'Investor & Jury Exposure',
      status: 'Confirmed Format',
      description:
        'Present live prototypes and venture roadmaps before angel networks, venture scouts, and industry decision-makers.',
    },
    {
      id: 'pitching-stage',
      index: '03',
      title: 'National Pitching Arena',
      status: 'Confirmed Format',
      description:
        'Compete on a high-rigour stage benchmarked against founders from leading engineering, management, and design campuses across India.',
    },
    {
      id: 'incubation',
      index: '04',
      title: 'Incubation & Prototyping Support',
      status: 'Subject to Confirmation',
      description:
        'Pathways toward institutional incubation, workspace access, and technical advisory through VIT-AP IIEC & ecosystem partners.',
    },
    {
      id: 'networking',
      index: '05',
      title: 'Cross-Disciplinary Founder Network',
      status: 'Confirmed Format',
      description:
        'Connect directly with peers, technologists, legal/IP advisors, and enterprise leaders inside Amaravati’s growing innovation corridor.',
    },
    {
      id: 'recognition',
      index: '06',
      title: 'Awards, Certificates & Visibility',
      status: 'Subject to Confirmation',
      description:
        'Cash awards, recognition for winning ventures, and official showcase coverage across university and regional startup channels.',
    },
  ],
};
