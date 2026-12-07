import type { RegistrationRow } from '@/lib/database.types';

/**
 * DEMO REGISTRATIONS: placeholder data for the signed-in pages (DESIGN.md §5.14, §5.15).
 * Shaped like real `registrations` rows so the pages can switch to getMyRegistration()
 * and listAllRegistrationsForAdmin() from src/services/launchpadDb.ts without layout changes.
 * Every value here is made up and marked as demo; none of it is event content.
 */
export type DemoRegistration = Pick<
  RegistrationRow,
  | 'id'
  | 'team_code'
  | 'team_name'
  | 'institution'
  | 'city'
  | 'state'
  | 'track_code'
  | 'category'
  | 'venture_title'
  | 'problem_statement'
  | 'solution_summary'
  | 'lead_name'
  | 'lead_email'
  | 'lead_degree_year'
  | 'members'
  | 'pitch_deck_name'
  | 'pitch_deck_verified'
  | 'verification_status'
  | 'shortlist_stage'
  | 'finale_fee_status'
  | 'reviewer_notes'
  | 'reviewed_at'
  | 'created_at'
>;

/** The demo team account's own registration (id 1). */
export const DEMO_TEAM_ID = 1;

const base = {
  city: 'Amaravati',
  state: 'Andhra Pradesh',
  institution: 'Demo Institute',
  lead_degree_year: 'B.Tech, 3rd year',
  members: [],
  pitch_deck_name: null,
  pitch_deck_verified: false,
  verification_status: 'pending_verification',
  shortlist_stage: 'registered',
  finale_fee_status: 'not_applicable',
  reviewer_notes: null,
  reviewed_at: null,
} as const;

function demoTeam(n: number, overrides: Partial<DemoRegistration>): DemoRegistration {
  return {
    ...base,
    id: n,
    team_code: `VLP27-DEMO-${n}`,
    team_name: `Demo Team ${n}`,
    track_code: 'TRK-01',
    category: 'ideation',
    venture_title: `Demo venture ${n}`,
    problem_statement: 'Demo problem statement from registration.',
    solution_summary: 'Demo solution summary from registration.',
    lead_name: `Demo Lead ${n}`,
    lead_email: `lead${n}@vlaunchpad.demo`,
    created_at: '2026-12-02T10:00:00+05:30',
    ...overrides,
    members: [...(overrides.members ?? [])],
  };
}

export const DEMO_REGISTRATIONS: DemoRegistration[] = [
  demoTeam(DEMO_TEAM_ID, {
    team_code: 'VLP27-DEMO',
    team_name: 'Demo Team',
    track_code: 'TRK-03',
    venture_title: 'Demo venture title',
    problem_statement: 'Demo problem statement. Your team’s problem statement from registration appears here.',
    solution_summary: 'Demo solution summary. Your team’s proposed solution from registration appears here.',
    lead_name: 'Demo Team Lead',
    lead_email: 'team@vlaunchpad.demo',
    members: [
      { name: 'Demo Member Two', email: 'member2@vlaunchpad.demo', phone: '', role: 'Product', degreeYear: 'BBA, 2nd year' },
      { name: 'Demo Member Three', email: 'member3@vlaunchpad.demo', phone: '', role: 'Research', degreeYear: 'B.Sc, 3rd year' },
    ],
    created_at: '2026-12-01T10:00:00+05:30',
  }),
  demoTeam(2, { track_code: 'TRK-02', category: 'startup_pitching', pitch_deck_name: 'demo-team-2-deck.pdf' }),
  demoTeam(3, { track_code: 'TRK-04', pitch_deck_name: 'demo-team-3-deck.pptx', pitch_deck_verified: true, verification_status: 'verified', shortlist_stage: 'round1_top80', reviewed_at: '2026-12-05T15:00:00+05:30' }),
  demoTeam(4, { track_code: 'TRK-05', verification_status: 'changes_requested', reviewer_notes: 'Demo note: add the faculty mentor’s name.', reviewed_at: '2026-12-04T12:00:00+05:30' }),
  demoTeam(5, { track_code: 'TRK-01', category: 'startup_pitching', pitch_deck_name: 'demo-team-5-deck.pdf' }),
  demoTeam(6, { track_code: 'TRK-03', category: 'industry_stall' }),
];

export const DEMO_REGISTRATION = DEMO_REGISTRATIONS[0];

/** Pitch deck deadline, from STARTUP_JOURNEY stage 2 ("submit idea pitch decks by January 23, 2027"). */
export const PITCH_DECK_DEADLINE = 'January 23, 2027';

/** Order of the shortlist stages a team moves through (not_selected is shown separately). */
export const SHORTLIST_ORDER = ['registered', 'round1_top80', 'finale_selected'] as const;
