export interface NavChild {
  label: string;
  to: string;
  description?: string;
  group?: string;
}

export interface NavItem {
  id: string;
  label: string;
  to?: string;
  children?: NavChild[];
}

export const PRIMARY_NAV: NavItem[] = [
  { id: 'home', label: 'Home', to: '/' },
  {
    id: 'about',
    label: 'About',
    children: [
      { label: 'About V-LaunchPad', to: '/about', description: 'Vision, purpose & the 6th Edition' },
      { label: 'About the Organisers', to: '/organisers', description: 'VIT-AP University, VSB & IIEC' },
      { label: 'FAQs', to: '/faqs', description: 'Answers on format, tracks & logistics' },
      {
        label: 'Editions 1–5 Archive',
        to: '/previous-editions',
        description: '2022–2026 journey & 2027 chapter',
        group: 'Previous Editions',
      },
      {
        label: 'Gallery',
        to: '/gallery',
        description: 'Edition photos, moments & reels',
        group: 'Previous Editions',
      },
    ],
  },
  {
    id: 'competition',
    label: 'Competition',
    children: [
      { label: 'Competition & Tracks', to: '/competition', description: '5 thematic venture tracks & stages' },
      { label: 'Eligibility & Rules', to: '/eligibility', description: 'Team rules, criteria & conduct' },
      { label: 'Prizes & Opportunities', to: '/prizes', description: 'Awards, incubation & grants' },
      { label: 'Team Portal & PPT Upload', to: '/portal', description: 'Submit pitch deck & track shortlisting' },
      { label: 'Verification Desk', to: '/admin', description: 'Organiser & Jury review console' },
    ],
  },
  { id: 'portal', label: 'Portal', to: '/portal' },
  { id: 'schedule', label: 'Schedule', to: '/schedule' },
  {
    id: 'people',
    label: 'Speakers',
    children: [
      { label: 'Speakers & Jury', to: '/speakers', description: 'Keynote leaders & pitch evaluators' },
      { label: 'Mentors', to: '/mentors', description: 'Startup coaches & domain advisors' },
    ],
  },
  { id: 'sponsors', label: 'Sponsors', to: '/sponsors' },
  { id: 'team', label: 'Team', to: '/team' },
  { id: 'contact', label: 'Contact', to: '/contact' },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'Summit',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About V-LaunchPad', to: '/about' },
      { label: 'About the Organisers', to: '/organisers' },
      { label: 'Previous Editions', to: '/previous-editions' },
      { label: 'Gallery', to: '/gallery' },
    ],
  },
  {
    heading: 'Compete',
    links: [
      { label: 'Competition & Tracks', to: '/competition' },
      { label: 'Eligibility & Rules', to: '/eligibility' },
      { label: 'Schedule & Dates', to: '/schedule' },
      { label: 'Prizes & Opportunities', to: '/prizes' },
      { label: 'Registration', to: '/register' },
      { label: 'Team Portal & PPT Upload', to: '/portal' },
      { label: 'Verification Desk', to: '/admin' },
    ],
  },
  {
    heading: 'Community',
    links: [
      { label: 'Speakers & Jury', to: '/speakers' },
      { label: 'Mentors', to: '/mentors' },
      { label: 'Sponsors & Partners', to: '/sponsors' },
      { label: 'Organising Team', to: '/team' },
      { label: 'FAQs', to: '/faqs' },
      { label: 'Contact', to: '/contact' },
      { label: 'Privacy Policy', to: '/privacy' },
    ],
  },
];
