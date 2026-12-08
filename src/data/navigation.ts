export interface NavChild {
  label: string;
  to: string;
  description?: string;
}

export interface NavItem {
  id: string;
  label: string;
  to?: string;
  children?: NavChild[];
}

/** Pass 4 (DESIGN.md §5.1): five items. Sponsors, Team, Mentors and Gallery are reached from the footer (FOOTER_COLUMNS); Portal and Contact sit in the dropdowns. */
export const PRIMARY_NAV: NavItem[] = [
  { id: 'home', label: 'Home', to: '/' },
  {
    id: 'about',
    label: 'About',
    children: [
      { label: 'About V-LaunchPad', to: '/about', description: 'Vision, purpose & the 6th Edition' },
      { label: 'About the Organisers', to: '/organisers', description: 'VIT-AP University, VSB & IIEC' },
      { label: 'FAQs', to: '/faqs', description: 'Answers on format, tracks & logistics' },
      { label: 'Contact', to: '/contact', description: 'Reach the organising desk' },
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
  { id: 'schedule', label: 'Schedule', to: '/schedule' },
  { id: 'speakers', label: 'Speakers', to: '/speakers' },
  { id: 'editions', label: 'Editions', to: '/previous-editions' },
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
