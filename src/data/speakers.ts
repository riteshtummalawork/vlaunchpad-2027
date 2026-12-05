export interface PersonProfile {
  id: string;
  name: string;
  designation: string;
  organisation: string;
  roleType: 'Keynote Speaker' | 'Jury Member' | 'Mentor';
  domain: string;
  photoSrc: string | null;
  bio: string;
  linkedinUrl?: string | null;
  announced: boolean;
}

export const SPEAKERS_AND_JURY: {
  isAnnounced: boolean;
  announcementNote: string;
  profiles: PersonProfile[];
} = {
  isAnnounced: false,
  announcementNote:
    'Keynote speakers and the 2027 national jury panel are currently being confirmed. Official profiles will be published here upon confirmation.',
  profiles: [
    {
      id: 'keynote-1',
      name: 'To Be Announced',
      designation: 'Chief Guest & Keynote Speaker',
      organisation: 'Venture Capital / Industry Leadership',
      roleType: 'Keynote Speaker',
      domain: 'Venture Scaling & National Innovation',
      photoSrc: null,
      bio: 'Speaker profile will be updated once officially confirmed by VIT-AP University.',
      announced: false,
    },
    {
      id: 'jury-1',
      name: 'To Be Announced',
      designation: 'Lead Jury Member',
      organisation: 'Institutional Investor / Angel Network',
      roleType: 'Jury Member',
      domain: 'Deep Tech & Industry 4.0',
      photoSrc: null,
      bio: 'Jury panelist details will be released ahead of the final pitching showcase.',
      announced: false,
    },
    {
      id: 'jury-2',
      name: 'To Be Announced',
      designation: 'Jury Member',
      organisation: 'Enterprise Founder & Ecosystem Advisor',
      roleType: 'Jury Member',
      domain: 'Sustainability, HealthTech & AgriTech',
      photoSrc: null,
      bio: 'Jury panelist details will be released ahead of the final pitching showcase.',
      announced: false,
    },
    {
      id: 'jury-3',
      name: 'To Be Announced',
      designation: 'Jury Member',
      organisation: 'Consumer Tech & FinTech Leadership',
      roleType: 'Jury Member',
      domain: 'Consumer Tech, SaaS & Media',
      photoSrc: null,
      bio: 'Jury panelist details will be released ahead of the final pitching showcase.',
      announced: false,
    },
  ],
};

export const MENTORS_CONFIG: {
  isAnnounced: boolean;
  announcementNote: string;
  mentorshipTracks: Array<{ id: string; title: string; focus: string }>;
  mentors: PersonProfile[];
} = {
  isAnnounced: false,
  announcementNote:
    'The 2027 mentor cohort (comprising startup founders, VSB faculty advisors, and IIEC incubation specialists) will be announced prior to Stage 04.',
  mentorshipTracks: [
    {
      id: 'mt-pmf',
      title: 'Product & Customer Validation',
      focus: 'Discovery interviews, MVP scoping, and early adopter acquisition.',
    },
    {
      id: 'mt-finance',
      title: 'Unit Economics & Pitch Readiness',
      focus: 'Financial projections, pricing architecture, and investor narrative clarity.',
    },
    {
      id: 'mt-tech',
      title: 'Deep Tech, IP & Compliance',
      focus: 'Prototype engineering, patentability, and regulatory readiness.',
    },
  ],
  mentors: [
    {
      id: 'mentor-1',
      name: 'To Be Announced',
      designation: 'Startup Mentor',
      organisation: 'VIT-AP IIEC & Industry Partner Network',
      roleType: 'Mentor',
      domain: 'Product Strategy & Go-To-Market',
      photoSrc: null,
      bio: 'Mentor roster will be published after shortlist confirmation.',
      announced: false,
    },
    {
      id: 'mentor-2',
      name: 'To Be Announced',
      designation: 'Faculty & Venture Advisor',
      organisation: 'VIT-AP School of Business',
      roleType: 'Mentor',
      domain: 'Business Models & Financial Viability',
      photoSrc: null,
      bio: 'Mentor roster will be published after shortlist confirmation.',
      announced: false,
    },
    {
      id: 'mentor-3',
      name: 'To Be Announced',
      designation: 'Domain Specialist',
      organisation: 'Incubation & Deep-Tech Ecosystem',
      roleType: 'Mentor',
      domain: 'Prototype Engineering & Scaling',
      photoSrc: null,
      bio: 'Mentor roster will be published after shortlist confirmation.',
      announced: false,
    },
  ],
};
