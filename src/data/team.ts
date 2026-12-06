export type TeamCategoryId =
  | 'advisors'
  | 'conveners'
  | 'advisory-board'
  | 'student-coordinators'
  | 'technical-team'
  | 'marketing-team'
  | 'event-management-team';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  photoSrc: string | null;
  linkedinUrl?: string | null;
  email?: string | null;
}

export interface TeamCategory {
  id: TeamCategoryId;
  label: string;
  description: string;
  confirmed: boolean;
  members: TeamMember[];
}

export const TEAM_CONFIG: {
  announcementNote: string;
  categories: TeamCategory[];
} = {
  announcementNote:
    'Confirmed Advisors, Conveners, and National Advisory Board guiding V-LaunchPad 2027 at VIT-AP University.',
  categories: [
    {
      id: 'advisors',
      label: 'Advisors',
      description: 'Institutional leadership guiding VIT-AP School of Business and IIEC for V-LaunchPad 2027.',
      confirmed: true,
      members: [
        {
          id: 'adv-arunkumar',
          name: 'Dr. Arunkumar Sivakumar',
          role: 'Advisor',
          department: 'Dean I/c, VIT-AP School of Business (VSB)',
          photoSrc: null,
        },
        {
          id: 'adv-ellison',
          name: 'Dr. Ellison MS',
          role: 'Advisor',
          department: 'Director, IIEC, VIT-AP University',
          photoSrc: null,
        },
      ],
    },
    {
      id: 'conveners',
      label: 'Conveners',
      description: 'Faculty conveners leading event execution and coordination at VIT-AP School of Business.',
      confirmed: true,
      members: [
        {
          id: 'conv-raghavendra',
          name: 'Dr. Raghavendra',
          role: 'Convener',
          department: 'Professor, VIT-AP School of Business (VSB)',
          photoSrc: null,
        },
        {
          id: 'conv-usha',
          name: 'Dr. Usha Seshadri',
          role: 'Convener',
          department: 'Associate Dean, VIT-AP School of Business (VSB)',
          photoSrc: null,
        },
      ],
    },
    {
      id: 'advisory-board',
      label: 'Advisory Board',
      description: 'Industry leaders, investors, incubator heads, and founders guiding V-LaunchPad 2027.',
      confirmed: true,
      members: [
        {
          id: 'ab-1',
          name: 'Sri Anurag Srivastava',
          role: 'Managing Director and CEO',
          department: 'Gainwell Group',
          photoSrc: null,
        },
        {
          id: 'ab-2',
          name: 'Dr. A Balachandran',
          role: 'Director',
          department: 'VIT-Technology Business Incubator, VIT Vellore',
          photoSrc: null,
        },
        {
          id: 'ab-3',
          name: 'Sri Rajiv Sharma',
          role: 'Founder and CEO',
          department: 'AgVysor Innovations LLP',
          photoSrc: null,
        },
        {
          id: 'ab-4',
          name: 'Sri Mallavarapu Suryateja',
          role: 'CEO',
          department: 'Ratan Tata Innovation Hub',
          photoSrc: null,
        },
        {
          id: 'ab-5',
          name: 'Sri Dipankar Biswas',
          role: 'Founder',
          department: 'ZenDot and FlipItMoney',
          photoSrc: null,
        },
        {
          id: 'ab-6',
          name: 'Sri Chandrasekhar Kupperi',
          role: 'Founder',
          department: 'Anova Corporate Advisors',
          photoSrc: null,
        },
        {
          id: 'ab-7',
          name: 'Sri Koushik Sekhar',
          role: 'Founder',
          department: 'Enlighten Capital, Chennai',
          photoSrc: null,
        },
        {
          id: 'ab-8',
          name: 'Sri Vikas D. Pandey',
          role: 'Program Manager, Transition and Transformation',
          department: 'Fujitsu Consulting India',
          photoSrc: null,
        },
        {
          id: 'ab-9',
          name: 'Sri Sandal Kotawala',
          role: 'CEO',
          department: 'Alfaleus Technology Pvt. Ltd, Hyderabad',
          photoSrc: null,
        },
      ],
    },
    {
      id: 'student-coordinators',
      label: 'Student Coordinators',
      description: 'Student leads managing participant onboarding, SAC stall setup, and hospitality.',
      confirmed: false,
      members: [],
    },
    {
      id: 'technical-team',
      label: 'Technical Team',
      description: 'Engineering, web platform, and digital operations team.',
      confirmed: false,
      members: [],
    },
    {
      id: 'marketing-team',
      label: 'Marketing & Outreach Team',
      description: 'National campus outreach and communications.',
      confirmed: false,
      members: [],
    },
    {
      id: 'event-management-team',
      label: 'Event Management Team',
      description: 'SAC Building, IIEC, and AB1 Board Room venue logistics.',
      confirmed: false,
      members: [],
    },
  ],
};
