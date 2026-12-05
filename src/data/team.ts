export type TeamCategoryId =
  | 'university-leadership'
  | 'faculty-coordinators'
  | 'organising-committee'
  | 'student-coordinators'
  | 'technical-team'
  | 'marketing-team'
  | 'event-management-team'
  | 'volunteers';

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
    'Only confirmed institutional units and named members are displayed. Individual faculty and student committee rosters for the 6th Edition (2027) will be updated here once finalised.',
  categories: [
    {
      id: 'university-leadership',
      label: 'University Leadership',
      description: 'Patrons and institutional leadership guiding VIT-AP University’s innovation mission.',
      confirmed: true,
      members: [
        {
          id: 'lead-1',
          name: 'Patron & University Leadership',
          role: 'Institutional Patronage · VIT-AP University',
          department: 'VIT-AP University, Amaravati',
          photoSrc: null,
        },
        {
          id: 'lead-2',
          name: 'Dean · VIT-AP School of Business',
          role: 'Academic Chair · V-LaunchPad',
          department: 'VIT-AP School of Business',
          photoSrc: null,
        },
      ],
    },
    {
      id: 'faculty-coordinators',
      label: 'Faculty Coordinators',
      description: 'Faculty leads from VIT-AP School of Business and IIEC overseeing academic rigour and jury coordination.',
      confirmed: true,
      members: [
        {
          id: 'fac-1',
          name: 'To Be Announced',
          role: 'Faculty Convenor — VSB',
          department: 'VIT-AP School of Business',
          photoSrc: null,
        },
        {
          id: 'fac-2',
          name: 'To Be Announced',
          role: 'Faculty Coordinator — IIEC',
          department: 'Innovation, Incubation & Entrepreneurship Cell',
          photoSrc: null,
        },
      ],
    },
    {
      id: 'organising-committee',
      label: 'Organising Committee',
      description: 'Core cross-functional steering committee orchestrating the 6th Edition.',
      confirmed: false,
      members: [],
    },
    {
      id: 'student-coordinators',
      label: 'Student Coordinators',
      description: 'Student leads managing participant onboarding, campus hospitality, and demo logistics.',
      confirmed: false,
      members: [],
    },
    {
      id: 'technical-team',
      label: 'Technical Team',
      description: 'Engineering, web platform, and digital infrastructure team.',
      confirmed: false,
      members: [],
    },
    {
      id: 'marketing-team',
      label: 'Marketing & Outreach Team',
      description: 'National campus outreach, communications, and brand storytelling.',
      confirmed: false,
      members: [],
    },
    {
      id: 'event-management-team',
      label: 'Event Management Team',
      description: 'Stage operations, pitch arena scheduling, and guest hospitality.',
      confirmed: false,
      members: [],
    },
    {
      id: 'volunteers',
      label: 'Volunteers',
      description: 'On-ground student volunteers supporting teams across the summit.',
      confirmed: false,
      members: [],
    },
  ],
};
