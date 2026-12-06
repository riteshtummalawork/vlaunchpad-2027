export interface ScheduleMilestone {
  id: string;
  phase: string;
  title: string;
  dateLabel: string;
  status: 'Upcoming' | 'To Be Announced' | 'Completed';
  description: string;
}

export interface SummitDaySession {
  id: string;
  time: string;
  title: string;
  track: string;
  location: string;
  note: string;
}

export const SCHEDULE_CONFIG = {
  isScheduleFinalised: true,
  announcementNote:
    'Official Event Timeline and Finale Logistics for V-LaunchPad 2027 (March 18–19, 2027) at VIT-AP University.',
  milestones: [
    {
      id: 'ms-brochure',
      phase: 'Phase 01',
      title: 'Release of Event Brochure & Website',
      dateLabel: 'November 30, 2026',
      status: 'Completed',
      description: 'Publication of official 2027 themes, prizes, timeline, and event website.',
    },
    {
      id: 'ms-registration',
      phase: 'Phase 02',
      title: 'Last Date for Registration',
      dateLabel: 'January 9, 2027',
      status: 'Upcoming',
      description: 'Final deadline to register student teams (up to 5 members, zero initial submission fee).',
    },
    {
      id: 'ms-mc1',
      phase: 'Phase 03',
      title: 'First Master Class',
      dateLabel: 'January 16, 2027',
      status: 'Upcoming',
      description: 'First venture-building master class led by reputed venture capitalists, open to all registered participants.',
    },
    {
      id: 'ms-deck',
      phase: 'Phase 04',
      title: 'Submission of Idea Pitch Decks',
      dateLabel: 'January 23, 2027',
      status: 'Upcoming',
      description: 'Registered teams submit their refined idea pitch decks and project proposals across the five themes.',
    },
    {
      id: 'ms-shortlist1',
      phase: 'Phase 05',
      title: 'First Shortlisting of Entries',
      dateLabel: 'February 6, 2027',
      status: 'Upcoming',
      description: 'Round 1 internal evaluation by Wadhwani Foundation-trained entrepreneurship faculty; 80 teams advance.',
    },
    {
      id: 'ms-mc2',
      phase: 'Phase 06',
      title: 'Second Master Class',
      dateLabel: 'February 13, 2027',
      status: 'Upcoming',
      description: 'Second VC master class guiding shortlisted teams to refine pitch decks and final project reports.',
    },
    {
      id: 'ms-shortlist2',
      phase: 'Phase 07',
      title: 'Final Shortlisting (Virtual)',
      dateLabel: 'February 20, 2027',
      status: 'Upcoming',
      description: 'Virtual evaluation by external jury across 5 tracks selecting Top 40 Ideation (8/track) and 20 Start-up Pitching teams.',
    },
    {
      id: 'ms-notify',
      phase: 'Phase 08',
      title: 'Communicating Finalists to Participants',
      dateLabel: 'February 24, 2027',
      status: 'Upcoming',
      description: 'Official invitations sent to shortlisted Finale teams with travel reimbursement and hostel details.',
    },
    {
      id: 'ms-finale',
      phase: 'Phase 09',
      title: 'Grand Finale at VIT-AP University',
      dateLabel: 'March 18–19, 2027',
      status: 'Upcoming',
      description: 'Two-day on-campus Finale featuring inauguration, prototype stalls in SAC Building, competition in IIEC & AB1 Board Room, and awards.',
    },
  ] as ScheduleMilestone[],
  summitDayAgenda: [
    {
      id: 'ag-1',
      time: 'March 18, 10:00 AM',
      title: 'Inauguration & Outstation Finalist Check-in',
      track: 'All Finalists',
      location: 'VIT-AP University Campus',
      note: 'Inaugural session followed by stall allocation; external teams receive hostel stay and bus/3-Tier AC travel support.',
    },
    {
      id: 'ag-2',
      time: 'Day 1 (Post Inauguration)',
      title: 'Prototype Display & 30 Industry/Sponsor Stalls',
      track: 'Expo & Prototypes',
      location: 'SAC Building, VIT-AP',
      note: 'Participants display working prototypes in dedicated SAC stalls alongside 30 non-competition industry & sponsor stalls.',
    },
    {
      id: 'ag-3',
      time: 'Day 1 (Simultaneous)',
      title: 'Ideation & Start-up Pitching Jury Evaluation',
      track: 'All 5 Themes',
      location: 'IIEC & AB1 Board Room',
      note: 'Top 40 Ideation teams and 20 Start-up Pitching teams evaluated live by VCs, angels, and industry experts on official rubrics.',
    },
    {
      id: 'ag-4',
      time: 'Day 1 – Day 2',
      title: 'Investor Mentoring & Seed Support Dialogues',
      track: 'Mentoring & Seed',
      location: 'IIEC & SAC Building',
      note: 'Jury VCs and angel investors mentor shortlisted ventures and evaluate high-potential ideas for seed fund support.',
    },
    {
      id: 'ag-5',
      time: 'March 19, Valedictory',
      title: 'Winners Announcement, Prizes & Internal Seed Grants',
      track: 'Awards & Grants',
      location: 'VIT-AP University Campus',
      note: 'Rs. 1,95,000 Start-up Pitching awards, Rs. 60,000 Ideation awards, and V-Launch Internal Seed Grant nominations for top 10 internal teams.',
    },
  ] as SummitDaySession[],
};
