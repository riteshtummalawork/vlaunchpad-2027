import type { RegistrationRow } from '@/lib/database.types';

/**
 * DEMO REGISTRATION: placeholder data for the signed-in pages (DESIGN.md §5.14).
 * Shaped like a real `registrations` row so the pages can switch to
 * getMyRegistration() from src/services/launchpadDb.ts without layout changes.
 * Every value here is made up and marked as demo; none of it is event content.
 */
export type DemoRegistration = Pick<
  RegistrationRow,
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
  | 'verification_status'
  | 'shortlist_stage'
  | 'created_at'
>;

export const DEMO_REGISTRATION: DemoRegistration = {
  team_code: 'VLP27-DEMO',
  team_name: 'Demo Team',
  institution: 'Demo Institute',
  city: 'Amaravati',
  state: 'Andhra Pradesh',
  track_code: 'TRK-03',
  category: 'ideation',
  venture_title: 'Demo venture title',
  problem_statement: 'Demo problem statement. Your team’s problem statement from registration appears here.',
  solution_summary: 'Demo solution summary. Your team’s proposed solution from registration appears here.',
  lead_name: 'Demo Team Lead',
  lead_email: 'team@vlaunchpad.demo',
  lead_degree_year: 'B.Tech, 3rd year',
  members: [
    { name: 'Demo Member Two', email: 'member2@vlaunchpad.demo', phone: '', role: 'Product', degreeYear: 'BBA, 2nd year' },
    { name: 'Demo Member Three', email: 'member3@vlaunchpad.demo', phone: '', role: 'Research', degreeYear: 'B.Sc, 3rd year' },
  ],
  verification_status: 'pending_verification',
  shortlist_stage: 'registered',
  created_at: '2026-12-01T10:00:00+05:30',
};

/** Pitch deck deadline, from STARTUP_JOURNEY stage 2 ("submit idea pitch decks by January 23, 2027"). */
export const PITCH_DECK_DEADLINE = 'January 23, 2027';

/** Order of the shortlist stages a team moves through (not_selected is shown separately). */
export const SHORTLIST_ORDER = ['registered', 'round1_top80', 'finale_selected'] as const;
