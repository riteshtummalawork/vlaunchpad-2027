export interface EditionRecord {
  editionNumber: number;
  editionLabel: string;
  year: number;
  title: string;
  dateDisplay: string;
  venue: string;
  description: string;
  highlights: string[];
  verifiedStats: Array<{ label: string; value: string }>;
  winners: Array<{ rank: string; teamName: string; note?: string }>;
  posterSrc: string | null;
  photos: Array<{ src: string; caption: string }>;
  videoUrl: string | null;
  status: 'completed' | 'upcoming';
}

export const PREVIOUS_EDITIONS: EditionRecord[] = [
  {
    editionNumber: 1,
    editionLabel: '1st Edition',
    year: 2022,
    title: 'V-LaunchPad: Inaugural Edition',
    dateDisplay: '2022, Inaugural Chapter',
    venue: 'VIT-AP University, Amaravati',
    description:
      'Established the annual national-level business plan and startup pitching platform at VIT-AP University to encourage campus entrepreneurship.',
    highlights: [
      'Inaugural national startup pitching platform hosted at VIT-AP University.',
      'Laid the foundation for cross-disciplinary student venture mentorship.',
    ],
    verifiedStats: [
      { label: 'Edition', value: '1st' },
      { label: 'Archive Metrics', value: 'Curating Official Records' },
    ],
    winners: [{ rank: 'Winners Archive', teamName: 'Official Records Updating' }],
    posterSrc: null,
    photos: [],
    videoUrl: null,
    status: 'completed',
  },
  {
    editionNumber: 2,
    editionLabel: '2nd Edition',
    year: 2023,
    title: 'V-LaunchPad: Expanding Campus Innovation',
    dateDisplay: '2023, 2nd Edition',
    venue: 'VIT-AP University, Amaravati',
    description:
      'Expanded inter-collegiate participation and strengthened collaboration between VIT-AP School of Business and the Innovation, Incubation and Entrepreneurship Cell.',
    highlights: [
      'Broadened thematic tracks across technology and social entrepreneurship.',
      'Deepened faculty and industry mentor involvement.',
    ],
    verifiedStats: [
      { label: 'Edition', value: '2nd' },
      { label: 'Archive Metrics', value: 'Curating Official Records' },
    ],
    winners: [{ rank: 'Winners Archive', teamName: 'Official Records Updating' }],
    posterSrc: null,
    photos: [],
    videoUrl: null,
    status: 'completed',
  },
  {
    editionNumber: 3,
    editionLabel: '3rd Edition',
    year: 2024,
    title: 'V-LaunchPad: National Venture Arena',
    dateDisplay: '2024, 3rd Edition',
    venue: 'VIT-AP University, Amaravati',
    description:
      'Brought together student founders and early-stage teams from institutions across India to validate market-ready business models.',
    highlights: [
      'Multi-stage screening with structured mentor review clinics.',
      'Live prototype evaluations alongside business plan presentations.',
    ],
    verifiedStats: [
      { label: 'Edition', value: '3rd' },
      { label: 'Archive Metrics', value: 'Curating Official Records' },
    ],
    winners: [{ rank: 'Winners Archive', teamName: 'Official Records Updating' }],
    posterSrc: null,
    photos: [],
    videoUrl: null,
    status: 'completed',
  },
  {
    editionNumber: 4,
    editionLabel: '4th Edition',
    year: 2025,
    title: 'V-LaunchPad: Scaling Deep-Tech & Impact',
    dateDisplay: '2025, 4th Edition',
    venue: 'VIT-AP University, Amaravati',
    description:
      'Elevated startup readiness through curated masterclasses, investor roundtables, and domain-specific venture tracks.',
    highlights: [
      'Dedicated masterclasses from seasoned entrepreneurs and industry practitioners.',
      'Stronger focus on prototype validation and commercial viability.',
    ],
    verifiedStats: [
      { label: 'Edition', value: '4th' },
      { label: 'Archive Metrics', value: 'Curating Official Records' },
    ],
    winners: [{ rank: 'Winners Archive', teamName: 'Official Records Updating' }],
    posterSrc: null,
    photos: [],
    videoUrl: null,
    status: 'completed',
  },
  {
    editionNumber: 5,
    editionLabel: '5th Edition',
    year: 2026,
    title: 'V-LaunchPad 2026: National Milestone',
    dateDisplay: 'April 18, 2026',
    venue: 'VIT-AP University Campus, Amaravati',
    description:
      'The fifth edition marked a major national milestone on April 18, 2026, drawing over 600 registrations from premier institutions including IITs, IIMs, and NITs, with shortlisted teams presenting physical prototypes and venture plans.',
    highlights: [
      'Held on April 18, 2026 at VIT-AP University Campus, Amaravati.',
      'Over 600 registrations from institutions across India including IITs, IIMs, and NITs.',
      'Shortlisted teams showcased live prototypes and business plans before industry leaders and venture mentors.',
    ],
    verifiedStats: [
      { label: 'Event Date', value: 'Apr 18, 2026' },
      { label: 'Registrations', value: '600+' },
      { label: 'Representation', value: 'IITs, IIMs, NITs+' },
    ],
    winners: [{ rank: 'Winners Archive', teamName: 'Official Winners List Pending Upload' }],
    posterSrc: null,
    photos: [],
    videoUrl: null,
    status: 'completed',
  },
];

export const SIXTH_EDITION_HIGHLIGHT: EditionRecord = {
  editionNumber: 6,
  editionLabel: '6th Edition',
  year: 2027,
  title: 'V-LaunchPad 2027: 6th Edition',
  dateDisplay: 'March 18, 2027, 10:00 AM IST',
  venue: 'VIT-AP University Campus, Amaravati',
  description:
    'Building on five editions of national momentum, V-LaunchPad 2027 introduces an elevated summit format designed around Ideate, Validate, Launch.',
  highlights: [
    'Five focused startup tracks spanning Sustainability, HealthTech, AgriTech, Deep Tech, and Consumer Tech.',
    'Structured mentorship clinics, investor jury exposure, and institutional incubation pathways.',
    'Grand Finale scheduled for March 18, 2027; prize pool and keynote lineup to be announced.',
  ],
  verifiedStats: [
    { label: 'Edition', value: '6th (2027)' },
    { label: 'Summit Date', value: 'March 18, 2027' },
    { label: 'Registrations', value: 'Opening Soon' },
  ],
  winners: [],
  posterSrc: null,
  photos: [],
  videoUrl: null,
  status: 'upcoming',
};
