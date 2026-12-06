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
    'A two-day flagship national innovation and startup pitching summit of VIT-AP University for students across India.',
  description:
    'Hosted at VIT-AP University (VSB, IIEC & V-TBIF) on March 18–19, 2027, V-LaunchPad brings together students with innovative business ideas or prototypes for VC-led master classes, live showcase stalls, and jury evaluation.',
  eventDateISO: '2027-03-18T10:00:00+05:30',
  eventDateDisplay: 'March 18–19, 2027 (10:00 AM IST)',
  venue: {
    name: 'VIT-AP University Campus',
    campus: 'SAC Building, IIEC & AB1 Board Room, Inavolu',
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
    showPrizeAmounts: true,
  },
  stats: [
    {
      id: 'editions-completed',
      label: 'Editions Completed',
      value: 5,
      suffix: '',
      displayFallback: '5',
      scope: 'historical',
      note: 'Five annual editions hosted at VIT-AP University (2022–2026)',
    },
    {
      id: 'edition5-registrations',
      label: '5th Edition Teams (2026)',
      value: 600,
      suffix: '+',
      displayFallback: '600+',
      scope: 'historical',
      note: 'Over 600 teams participated on April 18, 2026',
    },
    {
      id: 'institutions-2026',
      label: 'External Teams (2026)',
      value: 200,
      suffix: '+',
      displayFallback: '200+',
      scope: 'historical',
      note: 'External teams from premier institutions including IITs, NITs, and IIMs',
    },
    {
      id: 'edition6-finalists',
      label: '2027 Finale Lineup',
      value: null,
      displayFallback: '40 Ideation + 20 Startups',
      scope: 'edition-2027',
      note: 'Top 80 shortlisted in Round 1; 40 Ideation (8/track), 20 Startup Pitching & Expo, plus 30 Industry Stalls',
    },
    {
      id: 'edition6-prize',
      label: '2027 Proposed Cash Pool',
      value: null,
      displayFallback: 'Rs. 2,55,000',
      scope: 'edition-2027',
      note: 'Start-up Pitching (Rs. 1,95,000) & Ideation (Rs. 60,000) plus V-Launch Internal Seed Grant Scheme',
    },
    {
      id: 'edition6-masterclasses',
      label: '2027 VC Master Classes',
      value: null,
      displayFallback: 'Jan 16 & Feb 13, 2027',
      scope: 'edition-2027',
      note: 'Two virtual master classes by reputed venture capitalists open to all registered participants',
    },
  ],
  whyParticipate: [
    {
      id: 'masterclasses',
      index: '01',
      title: 'VC Master Classes (Jan & Feb 2027)',
      status: 'Confirmed Format',
      description:
        'Two master classes by reputed venture capitalists on January 16 and February 13, 2027, open to all registered participants to refine pitch decks into startup blueprints.',
    },
    {
      id: 'investor-exposure',
      index: '02',
      title: 'VC, Angel & Industry Jury Evaluation',
      status: 'Confirmed Format',
      description:
        'External jury members including venture capitalists, angel investors, and industry experts evaluate pitches in IIEC and AB1 Board Room and provide mentoring and seed fund support.',
    },
    {
      id: 'prototype-stalls',
      index: '03',
      title: 'Prototype Stalls & Industry Expo',
      status: 'Confirmed Format',
      description:
        'Showcase prototypes at dedicated stalls in SAC Building alongside 30 non-competition stalls reserved for industry start-ups and sponsors.',
    },
    {
      id: 'cash-prizes',
      index: '04',
      title: 'Rs. 2,55,000 Proposed Prize Pool & Grants',
      status: 'Confirmed Format',
      description:
        'Zero fee for initial submissions; cash awards across Start-up Pitching (top Rs. 1,00,000) and Ideation (top Rs. 30,000), plus V-Launch Internal Seed Grant eligibility for top 10 internal teams.',
    },
    {
      id: 'travel-hostel',
      index: '05',
      title: 'Travel Reimbursement & Hostel Stay',
      status: 'Confirmed Format',
      description:
        'Bus or 3-Tier AC train travel reimbursement and University hostel accommodation for external finale participants, plus university bus access from Vijayawada, Guntur, and Tenali.',
    },
    {
      id: 'structured-shortlist',
      index: '06',
      title: 'Two-Tier National Shortlisting',
      status: 'Confirmed Format',
      description:
        'Round 1 screening by Wadhwani Foundation-trained entrepreneurship faculty (top 80 teams) followed by virtual external jury selection across 5 tracks (8 ideation teams per track).',
    },
  ],
};
