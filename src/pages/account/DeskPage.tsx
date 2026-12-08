import { useId, useMemo, useState, type FormEvent } from 'react';
import { Navigate } from 'react-router-dom';
import { ChevronDown, Download, Search } from 'lucide-react';
import { usePageMeta } from '@/utils/seo';
import { AccountHeading } from '@/components/account/AccountLayout';
import { useDemoAuth } from '@/contexts/DemoAuthContext';
import { useDemoRegistrations, type ReviewPatch } from '@/hooks/useDemoRegistrations';
import type { DemoRegistration } from '@/data/demoTeam';
import type { FinaleFeeStatus, ParticipationCategory, ShortlistStage, TrackCode, VerificationStatus } from '@/lib/database.types';
import { FINALE_FEE_LABELS, SHORTLIST_LABELS, TRACK_LABELS, VERIFICATION_LABELS } from '@/services/launchpadDb';

const CATEGORY_SHORT: Record<ParticipationCategory, string> = {
  ideation: 'Ideation',
  startup_pitching: 'Start-up pitching',
  industry_stall: 'Industry stall',
};

const STATUS_DOT: Record<VerificationStatus, string> = {
  pending_verification: 'border border-[var(--rule-strong)]',
  verified: 'bg-[var(--ink)]',
  changes_requested: 'bg-[var(--accent)]',
  rejected: 'bg-[var(--muted)]',
};

const FILTERS: { id: 'all' | VerificationStatus; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'pending_verification', label: 'To review' },
  { id: 'verified', label: 'Verified' },
  { id: 'changes_requested', label: 'Changes requested' },
  { id: 'rejected', label: 'Not eligible' },
];

const fieldClass =
  'w-full h-11 px-3 rounded-[var(--radius-md)] border border-[var(--rule-strong)] bg-[var(--white)] text-[15px] text-[var(--ink)] focus:outline-none focus-visible:outline-3 focus-visible:outline-[var(--accent)]';

function csvCell(value: unknown) {
  return `"${String(value ?? '').replace(/"/g, '""')}"`;
}

/** DESIGN.md §5.15: the organiser's verification desk inside the signed-in area (demo data). */
export default function DeskPage() {
  usePageMeta({ title: 'Verification desk', description: 'Review V-LaunchPad 2027 registrations.', path: '/dashboard/desk' });
  const { account } = useDemoAuth();
  const { rows, review } = useDemoRegistrations();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['id']>('all');
  const [track, setTrack] = useState<'all' | TrackCode>('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<number | null>(null);
  const [saved, setSaved] = useState<string | null>(null);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: rows.length };
    rows.forEach((r) => (c[r.verification_status] = (c[r.verification_status] ?? 0) + 1));
    return c;
  }, [rows]);

  const visible = rows.filter((r) => {
    if (filter !== 'all' && r.verification_status !== filter) return false;
    if (track !== 'all' && r.track_code !== track) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return [r.team_code, r.team_name, r.venture_title, r.institution, r.lead_name, r.lead_email].join(' ').toLowerCase().includes(q);
  });

  if (account?.role !== 'organiser') return <Navigate to="/dashboard" replace />;

  const exportCsv = () => {
    const head = ['Team code', 'Team', 'Institution', 'Track', 'Category', 'Lead', 'Lead email', 'Deck', 'Deck checked', 'Application', 'Shortlist', 'Finale fee', 'Notes'];
    const body = visible.map((r) =>
      [r.team_code, r.team_name, r.institution, TRACK_LABELS[r.track_code], CATEGORY_SHORT[r.category], r.lead_name, r.lead_email, r.pitch_deck_name ?? '', r.pitch_deck_verified ? 'Yes' : 'No', VERIFICATION_LABELS[r.verification_status], SHORTLIST_LABELS[r.shortlist_stage], FINALE_FEE_LABELS[r.finale_fee_status], r.reviewer_notes ?? '']
        .map(csvCell)
        .join(','),
    );
    const url = URL.createObjectURL(new Blob([[head.map(csvCell).join(','), ...body].join('\n')], { type: 'text/csv' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'vlaunchpad-registrations-demo.csv' });
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <AccountHeading
        title="Verification desk"
        intro="Check each registration, confirm its pitch deck and move teams through the shortlist."
      />

      {/* Filters: status (with counts), track, search. */}
      <div className="mt-6 flex flex-col gap-4">
        <div role="group" aria-label="Filter by application status" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const on = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f.id)}
                className={`min-h-[40px] px-3.5 rounded-full text-sm transition-colors ${
                  on ? 'bg-[var(--ink)] text-[var(--white)]' : 'bg-[var(--stone)] text-[var(--ink)] hover:bg-[var(--rule)]'
                }`}
              >
                {f.label} <span className={`tabular ${on ? 'opacity-70' : 'text-[var(--muted)]'}`}>{counts[f.id] ?? 0}</span>
              </button>
            );
          })}
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <label className="relative flex-1">
            <span className="sr-only">Search teams</span>
            <Search size={16} aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search team, code, venture or lead"
              className={`${fieldClass} pl-9`}
            />
          </label>
          <label className="sm:w-56">
            <span className="sr-only">Track</span>
            <select value={track} onChange={(e) => setTrack(e.target.value as 'all' | TrackCode)} className={fieldClass}>
              <option value="all">All tracks</option>
              {(Object.keys(TRACK_LABELS) as TrackCode[]).map((code) => (
                <option key={code} value={code}>{TRACK_LABELS[code]}</option>
              ))}
            </select>
          </label>
          <button type="button" onClick={exportCsv} className="btn btn-ghost !min-h-[44px] shrink-0">
            <Download size={16} aria-hidden="true" /> Export CSV
          </button>
        </div>
      </div>

      <p role="status" className="mt-6 text-sm text-[var(--muted)]">
        {saved ?? `Showing ${visible.length} of ${rows.length} teams.`}
      </p>

      {/* Each team expands in place to its review form (same pattern as the journey, §5.7). */}
      <ul className="mt-3 list-none p-0 m-0 border-t border-[var(--rule)]">
        {visible.map((row) => {
          const open = openId === row.id;
          return (
            <li key={row.id} className="border-b border-[var(--rule)]">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`review-${row.id}`}
                onClick={() => {
                  setOpenId(open ? null : row.id);
                  setSaved(null);
                }}
                className="w-full grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1fr)_11rem_auto] items-center gap-x-6 gap-y-1 py-4 text-left hover:bg-[var(--stone)] -mx-3 px-3 w-[calc(100%+24px)] rounded-[var(--radius-md)]"
              >
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold truncate">{row.team_name}</span>
                  <span className="block text-sm text-[var(--muted)] truncate">
                    {row.team_code}, {TRACK_LABELS[row.track_code]}, {CATEGORY_SHORT[row.category]}
                  </span>
                </span>
                <span className="hidden sm:flex items-center gap-2 text-sm">
                  <span aria-hidden="true" className={`size-2.5 rounded-full shrink-0 ${STATUS_DOT[row.verification_status]}`} />
                  {VERIFICATION_LABELS[row.verification_status]}
                </span>
                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className={`text-[var(--muted)] transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
                />
                <span className="sm:hidden col-span-2 flex items-center gap-2 text-sm text-[var(--muted)]">
                  <span aria-hidden="true" className={`size-2.5 rounded-full shrink-0 ${STATUS_DOT[row.verification_status]}`} />
                  {VERIFICATION_LABELS[row.verification_status]}
                </span>
              </button>
              {open && (
                <ReviewPanel
                  key={`${row.id}-${row.reviewed_at}`}
                  row={row}
                  onSave={(patch) => {
                    review(row.id, patch);
                    setSaved(`Decision saved for ${row.team_name}.`);
                  }}
                />
              )}
            </li>
          );
        })}
        {visible.length === 0 && (
          <li className="py-10 text-[15px] text-[var(--muted)]">
            No teams match these filters.{' '}
            <button type="button" className="text-link" onClick={() => { setFilter('all'); setTrack('all'); setQuery(''); }}>
              Clear filters
            </button>
          </li>
        )}
      </ul>

      <p className="mt-8 text-sm text-[var(--muted)] max-w-[65ch]">
        Demo mode: these teams are made up and decisions are saved only in this browser. The live desk at /admin uses
        the reviewer sign-in.
      </p>
    </>
  );
}

function ReviewPanel({ row, onSave }: { row: DemoRegistration; onSave: (patch: ReviewPatch) => void }) {
  const uid = useId();
  const [status, setStatus] = useState<VerificationStatus>(row.verification_status);
  const [deckOk, setDeckOk] = useState(row.pitch_deck_verified);
  const [stage, setStage] = useState<ShortlistStage>(row.shortlist_stage);
  const [fee, setFee] = useState<FinaleFeeStatus>(row.finale_fee_status);
  const [notes, setNotes] = useState(row.reviewer_notes ?? '');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSave({ verification_status: status, pitch_deck_verified: deckOk, shortlist_stage: stage, finale_fee_status: fee, reviewer_notes: notes });
  };

  const details = [
    { label: 'Venture', value: row.venture_title },
    { label: 'Institution', value: `${row.institution}, ${row.city}` },
    { label: 'Lead', value: `${row.lead_name}, ${row.lead_email}` },
    { label: 'Team size', value: `${row.members.length + 1} of 5` },
    { label: 'Problem', value: row.problem_statement },
  ];

  return (
    <div id={`review-${row.id}`} className="mb-5 p-5 sm:p-6 rounded-[var(--radius-md)] bg-[var(--stone)] grid gap-8 lg:grid-cols-2">
      <div className="min-w-0">
        <dl className="m-0 flex flex-col gap-3">
          {details.map((d) => (
            <div key={d.label}>
              <dt className="text-sm text-[var(--muted)]">{d.label}</dt>
              <dd className="m-0 text-[15px] break-words">{d.value}</dd>
            </div>
          ))}
          <div>
            <dt className="text-sm text-[var(--muted)]">Pitch deck</dt>
            <dd className="m-0 text-[15px] break-all">{row.pitch_deck_name ?? 'Not uploaded yet'}</dd>
          </div>
        </dl>
        {row.reviewed_at && (
          <p className="mt-4 text-sm text-[var(--muted)]">
            Last reviewed {new Date(row.reviewed_at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
          </p>
        )}
      </div>

      <form onSubmit={submit} className="min-w-0 flex flex-col gap-5">
        <fieldset className="m-0 p-0 border-0">
          <legend className="text-sm font-semibold mb-2">Application</legend>
          <div className="grid sm:grid-cols-2 gap-x-4 gap-y-1">
            {(Object.keys(VERIFICATION_LABELS) as VerificationStatus[]).map((s) => (
              <label key={s} className="flex items-center gap-2.5 min-h-[40px] text-[15px] cursor-pointer">
                <input type="radio" name={`${uid}-status`} value={s} checked={status === s} onChange={() => setStatus(s)} className="size-4 accent-[var(--accent)]" />
                {VERIFICATION_LABELS[s]}
              </label>
            ))}
          </div>
        </fieldset>

        <label className={`flex items-center gap-2.5 min-h-[40px] text-[15px] ${row.pitch_deck_name ? 'cursor-pointer' : 'text-[var(--muted)]'}`}>
          <input type="checkbox" checked={deckOk} disabled={!row.pitch_deck_name} onChange={(e) => setDeckOk(e.target.checked)} className="size-4 accent-[var(--accent)]" />
          Pitch deck checked{!row.pitch_deck_name && ' (no deck yet)'}
        </label>

        <div className="flex flex-col gap-4">
          <label className="block">
            <span className="block text-sm font-semibold mb-2">Shortlist</span>
            <select value={stage} onChange={(e) => setStage(e.target.value as ShortlistStage)} className={fieldClass}>
              {(Object.keys(SHORTLIST_LABELS) as ShortlistStage[]).map((s) => (
                <option key={s} value={s}>{SHORTLIST_LABELS[s]}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="block text-sm font-semibold mb-2">Finale fee</span>
            <select value={fee} onChange={(e) => setFee(e.target.value as FinaleFeeStatus)} className={fieldClass}>
              {(Object.keys(FINALE_FEE_LABELS) as FinaleFeeStatus[]).map((s) => (
                <option key={s} value={s}>{FINALE_FEE_LABELS[s]}</option>
              ))}
            </select>
          </label>
        </div>
        {stage === 'finale_selected' && fee === 'not_applicable' && (
          <p className="-mt-2 text-sm text-[var(--muted)]">Finale teams owe the finale fee, so saving sets it to due.</p>
        )}

        <label className="block">
          <span className="block text-sm font-semibold mb-2">Note to the team</span>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            placeholder="What should they fix or know?"
            className={`${fieldClass} h-auto py-2.5 resize-y`}
          />
        </label>

        <button type="submit" className="btn btn-primary self-start">
          Save decision
        </button>
      </form>
    </div>
  );
}
