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
    title: 'Registration & Brochure Release',
    phase: 'IDEATE',
    dateStatus: 'Nov 30, 2026 – Jan 9, 2027',
    summary:
      'Open to all students across India with up to 5 members per team. Zero registration fee for initial entry; register before January 9, 2027.',
    deliverable: 'Registered Team (Up to 5 Members)',
  },
  {
    step: 2,
    code: 'STAGE 02',
    title: 'VC Master Class I & Pitch Submission',
    phase: 'IDEATE',
    dateStatus: 'Jan 16 & Jan 23, 2027',
    summary:
      'Registered participants attend the First Master Class by reputed venture capitalists on January 16, 2027 and submit idea pitch decks by January 23, 2027.',
    deliverable: 'Project Proposal & Idea Pitch Deck',
  },
  {
    step: 3,
    code: 'STAGE 03',
    title: 'First Shortlisting (Wadhwani Faculty)',
    phase: 'VALIDATE',
    dateStatus: 'February 6, 2027',
    summary:
      'First round of internal screening conducted by entrepreneurship faculty trained by Wadhwani Foundation; a total of 80 teams advance to Round 2.',
    deliverable: 'Top 80 Round-2 Shortlist',
  },
  {
    step: 4,
    code: 'STAGE 04',
    title: 'Master Class II & Virtual Shortlisting',
    phase: 'VALIDATE',
    dateStatus: 'Feb 13, 20 & 24, 2027',
    summary:
      'Second VC Master Class on February 13; external jury virtual shortlisting across 5 tracks on February 20 (Top 40 Ideation, 8 per track, plus 20 Start-up Pitching teams); results communicated February 24.',
    deliverable: '40 Ideation + 20 Start-up Finalists',
  },
  {
    step: 5,
    code: 'STAGE 05',
    title: 'Final Pitching & Prototype Display',
    phase: 'LAUNCH',
    dateStatus: 'March 18–19, 2027',
    summary:
      'Following inauguration on March 18, finalists showcase prototypes at dedicated stalls in SAC Building while jury pitches run simultaneously in IIEC and AB1 Board Room.',
    deliverable: 'Live Stall Demo & Rubric Evaluation',
  },
  {
    step: 6,
    code: 'STAGE 06',
    title: 'Awards, Seed Support & Grants',
    phase: 'LAUNCH',
    dateStatus: 'March 18–19, 2027',
    summary:
      'Proposed cash prizes across Start-up Pitching and Ideation tracks, VC/angel mentoring and seed support, plus V-Launch Internal Seed Grant Scheme access for top 10 internal teams.',
    deliverable: 'Cash Prizes & Seed Pathways',
  },
];

export const COMPETITION_TRACKS: CompetitionTrack[] = [
  {
    id: 'sustainable-social',
    code: 'TRK-01',
    name: 'Sustainable & Social Impact',
    focusAreas: [
      'Circular Economy',
      'Clean Energy & Green Tech',
      'Water & Sanitation',
      'Financial & Digital Inclusion',
      'Education for All',
      'Gender & Equity Solutions',
    ],
    description:
      'Focus on ideas that solve critical social and environmental challenges.',
  },
  {
    id: 'healthtech-bio',
    code: 'TRK-02',
    name: 'HealthTech & Bio-Innovation',
    focusAreas: [
      'Affordable Diagnostics & Telehealth',
      'Mental Health Solutions',
      'Ageing & Elder Care',
      'Preventive Healthcare',
      'Precision Nutrition',
      'Biomedical Devices',
    ],
    description:
      'Focus on improving health outcomes, accessibility, and system efficiency.',
  },
  {
    id: 'agritech-food',
    code: 'TRK-03',
    name: 'AgriTech & Food Security',
    focusAreas: [
      'Climate-Resilient Farming',
      'Precision Agriculture & IoT',
      'Farm-to-Fork Traceability',
      'Alternative Proteins & Food Tech',
      'Post-Harvest Loss Reduction',
      'Agri-Finance & Market Access',
    ],
    description:
      'Focus on revolutionizing agriculture and the food value chain.',
  },
  {
    id: 'industry4-deeptech',
    code: 'TRK-04',
    name: 'Industry 4.0 and Deep Tech',
    focusAreas: [
      'AI & Machine Learning Applications',
      'Robotics & Drones',
      'Advanced Manufacturing',
      'IoT & Smart Infrastructure',
      'Space Tech Applications',
      'Quantum Computing Use-Cases',
    ],
    description:
      'Focus on cutting-edge technology with high innovation potential.',
  },
  {
    id: 'consumer-media',
    code: 'TRK-05',
    name: 'Consumer Tech, Media & Services Economy',
    focusAreas: [
      'Edutainment & Gaming',
      'Future of Work & Collaboration',
      'E-commerce & Direct-to-Consumer Brands',
      'Regional Language & Vernacular Tech',
      'Tourism & Experience Economy',
      'Creator Economy Tools',
    ],
    description:
      'Focus on ideas that shape lifestyle, entertainment, and creative industries.',
  },
];

/**
 * Choices for the track field on the registration and team-edit forms: the five
 * official tracks plus "Other" for ventures that fit none of them. "Other" is not
 * a track of its own, so it stays out of COMPETITION_TRACKS (counts, track pages).
 */
export const REGISTRATION_TRACK_OPTIONS: { code: string; label: string }[] = [
  ...COMPETITION_TRACKS.map((track) => ({ code: track.code, label: `${track.code}: ${track.name}` })),
  { code: 'OTHER', label: 'Other' },
];

export const ELIGIBILITY_CONFIG: EligibilityConfig = {
  isConfirmed: true,
  teamSizeDisplay: 'Up to 5 members per team (open to students across India)',
  feeDisplay:
    'Zero initial submission fee. Shortlisted Finale fees: Ideation Rs. 1,000 + GST | Prototype Display + Competition Rs. 2,000 + GST | Industry Stalls Rs. 5,000 + GST',
  deadlineDisplay: 'January 9, 2027 (Pitch Deck Deadline: January 23, 2027)',
  whoCanApply: [
    'All students across India with a unique business plan or an ideation-stage innovative concept.',
    'Student teams comprising up to 5 members submitting proposals for scrutiny and Round 1 shortlisting.',
    'Early-stage student startups eligible for the Start-up Pitching & Expo track (20 shortlisted teams) and 40 Ideation finale slots (8 entries per track).',
    'Industry startups and sponsors may reserve from 30 non-competition exhibition stalls (Rs. 5,000 + GST).',
  ],
  guidelines: [
    'Initial registration and project proposal submissions carry no registration fee.',
    'Round 1 (80 teams) is screened internally by entrepreneurship faculty trained by the Wadhwani Foundation.',
    'Final virtual shortlisting on February 20, 2027 selects 40 Ideation finalists (8 per track) and 20 Start-up Pitching & Expo teams.',
    'Shortlisted Finale teams pay the applicable category fee (Ideation: Rs. 1,000 + GST; Prototype Display + Competition: Rs. 2,000 + GST).',
    'External Finale teams receive bus or 3-Tier AC train travel reimbursement and University hostel accommodation; local Vijayawada/Guntur/Tenali finalists may use university buses.',
  ],
  evaluationCriteria: [
    {
      title: 'Innovation & Problem Fit',
      description: 'Clarity and originality of the idea addressing challenges within the five core themes.',
    },
    {
      title: 'Technical & Prototype Readiness',
      description: 'Prototype maturity displayed in SAC Building stalls or practical feasibility in ideation proposals.',
    },
    {
      title: 'Business Model & Viability',
      description: 'Refined pitch deck, target customer validation, and conversion potential from ideation to startup.',
    },
    {
      title: 'Rubric & Jury Defense',
      description: 'Presentation clarity before external VC, angel, and industry jury members in IIEC and AB1 Board Room.',
    },
  ],
};
