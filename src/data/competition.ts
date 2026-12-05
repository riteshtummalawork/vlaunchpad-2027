export interface JourneyStage {
  step: number;
  code: string;
  title: string;
  phase: 'IDEATE' | 'VALIDATE' | 'LAUNCH';
  dateStatus: string;
  summary: string;
  deliverable: string;
}

export interface CompetitionTrack {
  id: string;
  code: string;
  name: string;
  focusAreas: string[];
  description: string;
}

export interface EligibilityConfig {
  isConfirmed: boolean;
  teamSizeDisplay: string;
  feeDisplay: string;
  deadlineDisplay: string;
  whoCanApply: string[];
  guidelines: string[];
  evaluationCriteria: Array<{
    title: string;
    description: string;
  }>;
}

export const STARTUP_JOURNEY: JourneyStage[] = [
  {
    step: 1,
    code: 'STAGE 01',
    title: 'Registration',
    phase: 'IDEATE',
    dateStatus: 'Opening Soon',
    summary:
      'Founding teams submit team composition, institutional affiliation, and venture track selection through the official registration portal.',
    deliverable: 'Confirmed Team Entry & Track Allocation',
  },
  {
    step: 2,
    code: 'STAGE 02',
    title: 'Idea Submission',
    phase: 'IDEATE',
    dateStatus: 'To Be Announced',
    summary:
      'Teams submit a structured venture brief covering problem statement, target market, solution architecture, and revenue logic.',
    deliverable: 'Executive Pitch Deck & Concept Summary',
  },
  {
    step: 3,
    code: 'STAGE 03',
    title: 'Screening & Shortlisting',
    phase: 'VALIDATE',
    dateStatus: 'To Be Announced',
    summary:
      'Expert reviewers evaluate submissions for originality, technical feasibility, market relevance, and execution readiness.',
    deliverable: 'National Shortlist Announcement',
  },
  {
    step: 4,
    code: 'STAGE 04',
    title: 'Mentorship & Masterclasses',
    phase: 'VALIDATE',
    dateStatus: 'To Be Announced',
    summary:
      'Shortlisted founders engage in mentor clinics and masterclasses with industry practitioners to refine financial models and prototypes.',
    deliverable: 'Validated Venture Deck & Prototype Readiness',
  },
  {
    step: 5,
    code: 'STAGE 05',
    title: 'Final Pitching',
    phase: 'LAUNCH',
    dateStatus: 'To Be Announced',
    summary:
      'Finalists pitch live and showcase working prototypes before the V-LaunchPad 2027 jury panel at VIT-AP University, Amaravati.',
    deliverable: 'Live Demo & Jury Q&A',
  },
  {
    step: 6,
    code: 'STAGE 06',
    title: 'Awards & Opportunities',
    phase: 'LAUNCH',
    dateStatus: 'To Be Announced',
    summary:
      'Top ventures receive recognition, awards, and pathways to incubation, ecosystem mentoring, and investor introductions.',
    deliverable: 'Awards & Incubation Pathways',
  },
];

export const COMPETITION_TRACKS: CompetitionTrack[] = [
  {
    id: 'sustainable-social',
    code: 'TRK-01',
    name: 'Sustainable & Social Impact',
    focusAreas: ['Clean Energy', 'Waste Management', 'Circular Economy', 'EdTech'],
    description:
      'Ventures addressing climate resilience, clean energy transitions, accessible education, and scalable social transformation.',
  },
  {
    id: 'healthtech-bio',
    code: 'TRK-02',
    name: 'HealthTech & Bio-Innovation',
    focusAreas: ['Telemedicine', 'Diagnostics', 'Medical Devices', 'Bio-Engineering'],
    description:
      'Solutions advancing affordable healthcare delivery, clinical diagnostics, medical robotics, and life-science innovation.',
  },
  {
    id: 'agritech-food',
    code: 'TRK-03',
    name: 'AgriTech & Food Security',
    focusAreas: ['Precision Farming', 'Agri Supply Chain', 'Smart Irrigation', 'Food Tech'],
    description:
      'Innovations empowering farmers, modernising agricultural supply chains, and improving sustainable food production.',
  },
  {
    id: 'industry4-deeptech',
    code: 'TRK-04',
    name: 'Industry 4.0 & Deep Tech',
    focusAreas: ['AI / ML', 'IoT & Embedded', 'Robotics', 'Blockchain'],
    description:
      'Research-driven engineering products built on artificial intelligence, automation, intelligent hardware, and industrial systems.',
  },
  {
    id: 'consumer-media',
    code: 'TRK-05',
    name: 'Consumer Tech & Media',
    focusAreas: ['FinTech', 'SaaS', 'E-Commerce', 'Digital Media & Gaming'],
    description:
      'Scalable digital platforms, software products, financial inclusion tools, and next-generation consumer experiences.',
  },
];

export const ELIGIBILITY_CONFIG: EligibilityConfig = {
  isConfirmed: false,
  teamSizeDisplay: 'To Be Confirmed for 2027 (Refer to Official Rulebook upon Release)',
  feeDisplay: 'To Be Confirmed (Previous edition featured zero registration fee)',
  deadlineDisplay: 'To Be Announced',
  whoCanApply: [
    'Undergraduate and postgraduate students enrolled across recognised institutions in India.',
    'Recent graduates building early-stage startups (typically ideation to 1–2 years old, subject to 2027 official rulebook confirmation).',
    'Cross-disciplinary student teams combining engineering, business, design, and domain expertise.',
  ],
  guidelines: [
    'All submissions must represent original work conceived and led by the participating team.',
    'Each team may submit under the thematic track that best aligns with its primary problem domain.',
    'Shortlisted teams must be available for mentorship sessions and final pitching as per the official 2027 schedule.',
    'Final competition rules, slide limits, and prototype display norms will be published in the official 2027 rulebook.',
  ],
  evaluationCriteria: [
    {
      title: 'Problem & Market Clarity',
      description: 'Depth of problem understanding, target user validation, and addressable opportunity.',
    },
    {
      title: 'Solution & Innovation',
      description: 'Originality of product, technical defensibility, and differentiation over existing alternatives.',
    },
    {
      title: 'Business Model Viability',
      description: 'Revenue logic, cost discipline, customer acquisition path, and scalability.',
    },
    {
      title: 'Execution & Presentation',
      description: 'Prototype maturity, team capability, and clarity during live jury interrogation.',
    },
  ],
};
