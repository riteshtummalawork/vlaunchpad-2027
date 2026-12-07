import { useCallback, useEffect, useState } from 'react';
import { DEMO_REGISTRATIONS, DEMO_TEAM_ID, type DemoRegistration } from '@/data/demoTeam';
import { useDemoDeck } from '@/hooks/useDemoDeck';

/**
 * Demo review decisions (DESIGN.md §5.15), kept in this browser and shared by the
 * organiser's desk and the team's own pages. Mirrors reviewRegistrationAsAdmin().
 */
export type ReviewPatch = Pick<
  DemoRegistration,
  'verification_status' | 'pitch_deck_verified' | 'shortlist_stage' | 'finale_fee_status' | 'reviewer_notes'
>;

const KEY = 'vlp-demo-reviews';
const EVENT = 'vlp-demo-reviews-change';

type Stored = Record<number, ReviewPatch & { reviewed_at: string }>;

function read(): Stored {
  try {
    return JSON.parse(window.localStorage.getItem(KEY) ?? '{}') as Stored;
  } catch {
    return {};
  }
}

export function useDemoRegistrations() {
  const [stored, setStored] = useState<Stored>(read);
  const { deck } = useDemoDeck();

  useEffect(() => {
    const sync = () => setStored(read());
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const rows: DemoRegistration[] = DEMO_REGISTRATIONS.map((row) => {
    const merged = { ...row, ...stored[row.id] };
    // The demo team's deck comes from its own Pitch deck page.
    return row.id === DEMO_TEAM_ID ? { ...merged, pitch_deck_name: deck?.name ?? null } : merged;
  });

  const review = useCallback((id: number, patch: ReviewPatch) => {
    // Same rule as reviewRegistrationAsAdmin: a finale pick owes the finale fee.
    const finale_fee_status =
      patch.shortlist_stage === 'finale_selected' && patch.finale_fee_status === 'not_applicable'
        ? 'pending'
        : patch.finale_fee_status;
    const next = {
      ...read(),
      [id]: { ...patch, finale_fee_status, reviewer_notes: patch.reviewer_notes?.trim() || null, reviewed_at: new Date().toISOString() },
    };
    window.localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { rows, review };
}
