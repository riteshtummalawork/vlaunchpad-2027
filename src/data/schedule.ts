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
  isScheduleFinalised: false,
  announcementNote:
    'Official 2027 milestone dates and Summit Day agenda slots will be published here once confirmed by VIT-AP University.',
  milestones: [
    {
      id: 'ms-launch',
      phase: 'Phase 01',
      title: 'Portal Launch & Registrations Open',
      dateLabel: 'To Be Announced',
      status: 'Upcoming',
      description: 'Official release of the 6th Edition rulebook and opening of team registrations.',
    },
    {
      id: 'ms-submission',
      phase: 'Phase 02',
      title: 'Pitch Deck & Venture Brief Deadline',
      dateLabel: 'To Be Announced',
      status: 'To Be Announced',
      description: 'Submission cutoff for Round 1 executive pitch decks across all five tracks.',
    },
    {
      id: 'ms-shortlist',
      phase: 'Phase 03',
      title: 'Shortlisted Teams Announcement',
      dateLabel: 'To Be Announced',
      status: 'To Be Announced',
      description: 'Publication of national finalists advancing to mentorship clinics.',
    },
    {
      id: 'ms-mentorship',
      phase: 'Phase 04',
      title: 'Pre-Summit Mentorship & Masterclasses',
      dateLabel: 'To Be Announced',
      status: 'To Be Announced',
      description: 'Structured review sessions with industry mentors and VSB / IIEC advisors.',
    },
    {
      id: 'ms-finale',
      phase: 'Phase 05',
      title: 'Grand Finale & Demo Showcase — Amaravati',
      dateLabel: 'To Be Announced · 2027',
      status: 'To Be Announced',
      description: 'On-campus final pitching, prototype showcase, keynote sessions, and valedictory awards.',
    },
  ] as ScheduleMilestone[],
  summitDayAgenda: [
    {
      id: 'ag-1',
      time: 'Morning · TBA',
      title: 'Team Check-in & Prototype Booth Setup',
      track: 'All Finalists',
      location: 'VIT-AP University Campus',
      note: 'Exact auditorium and room allocations will be announced to shortlisted teams.',
    },
    {
      id: 'ag-2',
      time: 'Morning · TBA',
      title: 'Inaugural Address & Opening Keynote',
      track: 'Plenary',
      location: 'Main Auditorium, VIT-AP',
      note: 'University leadership, VSB & IIEC welcome address, and chief guest keynote.',
    },
    {
      id: 'ag-3',
      time: 'Midday · TBA',
      title: 'Track-Wise Jury Pitching & Prototype Review',
      track: 'Competition Tracks',
      location: 'Pitch Arenas · VIT-AP',
      note: 'Live pitch presentations and jury Q&A across competition tracks.',
    },
    {
      id: 'ag-4',
      time: 'Afternoon · TBA',
      title: 'Founder & Investor Roundtable',
      track: 'Summit Dialogue',
      location: 'Main Auditorium, VIT-AP',
      note: 'Panel discussion on scaling student ventures from campus prototypes to market.',
    },
    {
      id: 'ag-5',
      time: 'Evening · TBA',
      title: 'Grand Finale Results & Valedictory Ceremony',
      track: 'Awards',
      location: 'Main Auditorium, VIT-AP',
      note: 'Announcement of V-LaunchPad 2027 winners, awards, and incubation citations.',
    },
  ] as SummitDaySession[],
};
