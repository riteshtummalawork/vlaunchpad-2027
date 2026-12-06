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
  isAnnounced: true,
  announcementNote:
    'External jury members include Venture Capitalists, Angel Investors, and Industry Experts evaluating teams in IIEC & AB1 Board Room and leading the January & February 2027 VC Master Classes. Guided by our confirmed Advisory Board below.',
  profiles: [
    {
      id: 'ab-anurag',
      name: 'Sri Anurag Srivastava',
      designation: 'Managing Director and CEO',
      organisation: 'Gainwell Group (Advisory Board)',
      roleType: 'Keynote Speaker',
      domain: 'Enterprise Leadership & Industrial Scaling',
      photoSrc: null,
      bio: 'Member of the V-LaunchPad 2027 Advisory Board guiding national venture and corporate leadership engagement.',
      announced: true,
    },
    {
      id: 'ab-balachandran',
      name: 'Dr. A Balachandran',
      designation: 'Director',
      organisation: 'VIT-Technology Business Incubator, VIT Vellore',
      roleType: 'Jury Member',
      domain: 'Technology Incubation & Commercialisation',
      photoSrc: null,
      bio: 'Advisory Board member bringing institutional TBI incubation and deep-tech scaling perspective to student founders.',
      announced: true,
    },
    {
      id: 'ab-suryateja',
      name: 'Sri Mallavarapu Suryateja',
      designation: 'CEO',
      organisation: 'Ratan Tata Innovation Hub',
      roleType: 'Jury Member',
      domain: 'Regional Innovation & Startup Ecosystem',
      photoSrc: null,
      bio: 'Advisory Board member supporting emerging venture ecosystems and university innovation hubs.',
      announced: true,
    },
    {
      id: 'ab-koushik',
      name: 'Sri Koushik Sekhar',
      designation: 'Founder',
      organisation: 'Enlighten Capital, Chennai',
      roleType: 'Jury Member',
      domain: 'Venture Capital & Seed Funding',
      photoSrc: null,
      bio: 'Advisory Board member representing early-stage capital, investor evaluation, and venture readiness.',
      announced: true,
    },
  ],
};

export const MENTORS_CONFIG: {
  isAnnounced: boolean;
  announcementNote: string;
  mentorshipTracks: Array<{ id: string; title: string; focus: string }>;
  mentors: PersonProfile[];
} = {
  isAnnounced: true,
  announcementNote:
    'Participants receive guidance through two VC Master Classes (January 16 & February 13, 2027), internal entrepreneurship faculty trained by Wadhwani Foundation, and our Advisory Board network.',
  mentorshipTracks: [
    {
      id: 'mt-vc-1',
      title: 'VC Master Class I (Jan 16, 2027)',
      focus: 'Open to all registered participants: converting innovative business ideas into fundable startups.',
    },
    {
      id: 'mt-wadhwani',
      title: 'Round 1 Scrutiny & Clinics',
      focus: 'Screening and feedback led by entrepreneurship faculty trained by the Wadhwani Foundation.',
    },
    {
      id: 'mt-vc-2',
      title: 'VC Master Class II (Feb 13, 2027)',
      focus: 'Refine pitch decks and final project reports ahead of February 20 external jury evaluation.',
    },
  ],
  mentors: [
    {
      id: 'mentor-rajiv',
      name: 'Sri Rajiv Sharma',
      designation: 'Founder and CEO (Advisory Board)',
      organisation: 'AgVysor Innovations LLP',
      roleType: 'Mentor',
      domain: 'AgriTech & Venture Strategy',
      photoSrc: null,
      bio: 'Advisory Board leader guiding founders from domain problem discovery through go-to-market validation.',
      announced: true,
    },
    {
      id: 'mentor-dipankar',
      name: 'Sri Dipankar Biswas',
      designation: 'Founder (Advisory Board)',
      organisation: 'ZenDot and FlipItMoney',
      roleType: 'Mentor',
      domain: 'FinTech & Consumer Tech',
      photoSrc: null,
      bio: 'Advisory Board entrepreneur supporting digital product founders on growth and monetization.',
      announced: true,
    },
    {
      id: 'mentor-chandrasekhar',
      name: 'Sri Chandrasekhar Kupperi',
      designation: 'Founder (Advisory Board)',
      organisation: 'Anova Corporate Advisors',
      roleType: 'Mentor',
      domain: 'Corporate Advisory & Unit Economics',
      photoSrc: null,
      bio: 'Advisory Board financial and strategic advisor helping student teams sharpen financial viability.',
      announced: true,
    },
  ],
};
