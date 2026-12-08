import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ClipboardCopy,
  Download,
  FileCheck2,
  History,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { AuthPanel } from '@/components/portal/AuthPanel';
import {
  FinaleFeeBadge,
  ShortlistBadge,
  VerificationBadge,
} from '@/components/portal/StatusBadges';
import { useAuth } from '@/contexts/AuthContext';
import { REGISTRATION_TRACK_OPTIONS } from '@/data/competition';
import type {
  AuditLogRow,
  FinaleFeeStatus,
  RegistrationRow,
  ShortlistStage,
  VerificationStatus,
} from '@/lib/database.types';
import {
  CATEGORY_LABELS,
  getAuditLogs,
  getPitchDeckSignedUrl,
  listAllRegistrationsForAdmin,
  reviewRegistrationAsAdmin,
  TRACK_LABELS,
} from '@/services/launchpadDb';
import { usePageMeta } from '@/utils/seo';

function escapeCsvCell(value: string | number | boolean | null | undefined): string {
  const str = String(value ?? '');
  return `"${str.replace(/"/g, '""')}"`;
}

export default function AdminPage() {
  usePageMeta({
    title: 'Verification Desk',
    description:
      'V-LaunchPad 2027 faculty screening, eligibility verification, pitch deck download, and shortlisting desk.',
    path: '/admin',
  });
  const { user, reviewerProfile, loading: authLoading, refreshReviewerProfile, signOut } =
    useAuth();

  const [registrations, setRegistrations] = useState<RegistrationRow[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [selectedLogs, setSelectedLogs] = useState<AuditLogRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [noticeMsg, setNoticeMsg] = useState<string | null>(null);
  const [copiedSql, setCopiedSql] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterTrack, setFilterTrack] = useState('ALL');
  const [filterCategory, setFilterCategory] = useState('ALL');
  const [filterVerification, setFilterVerification] = useState('ALL');
  const [filterShortlist, setFilterShortlist] = useState('ALL');
  const [filterDeck, setFilterDeck] = useState<'ALL' | 'WITH_DECK' | 'NO_DECK'>('ALL');

  const [reviewStatus, setReviewStatus] =
    useState<VerificationStatus>('pending_verification');
  const [reviewDeckVerified, setReviewDeckVerified] = useState(false);
  const [reviewStage, setReviewStage] = useState<ShortlistStage>('registered');
  const [reviewFeeStatus, setReviewFeeStatus] = useState<FinaleFeeStatus>('not_applicable');
  const [reviewNotes, setReviewNotes] = useState('');
  const [savingDecision, setSavingDecision] = useState(false);
  const [downloadingDeck, setDownloadingDeck] = useState(false);

  const loadRegistrations = useCallback(async () => {
    if (!reviewerProfile) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const rows = await listAllRegistrationsForAdmin();
      setRegistrations(rows);
      setSelectedId((prev) =>
        prev && rows.some((r) => r.id === prev) ? prev : (rows[0]?.id ?? null)
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load registrations.');
    } finally {
      setLoading(false);
    }
  }, [reviewerProfile]);

  useEffect(() => {
    loadRegistrations();
  }, [loadRegistrations]);

  const selectedReg = useMemo(
    () => registrations.find((r) => r.id === selectedId) ?? null,
    [registrations, selectedId]
  );

  useEffect(() => {
    if (!selectedReg) {
      setSelectedLogs([]);
      return;
    }
    setReviewStatus(selectedReg.verification_status);
    setReviewDeckVerified(selectedReg.pitch_deck_verified);
    setReviewStage(selectedReg.shortlist_stage);
    setReviewFeeStatus(selectedReg.finale_fee_status);
    setReviewNotes(selectedReg.reviewer_notes ?? '');
    getAuditLogs(selectedReg.id).then(setSelectedLogs).catch(() => setSelectedLogs([]));
  }, [selectedReg]);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return registrations.filter((row) => {
      if (filterTrack !== 'ALL' && row.track_code !== filterTrack) return false;
      if (filterCategory !== 'ALL' && row.category !== filterCategory) return false;
      if (filterVerification !== 'ALL' && row.verification_status !== filterVerification) {
        return false;
      }
      if (filterShortlist !== 'ALL' && row.shortlist_stage !== filterShortlist) return false;
      if (filterDeck === 'WITH_DECK' && !row.pitch_deck_path) return false;
      if (filterDeck === 'NO_DECK' && row.pitch_deck_path) return false;
      if (q) {
        const hay = [
          row.team_code,
          row.team_name,
          row.venture_title,
          row.institution,
          row.lead_name,
          row.lead_email,
          row.city,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    filterCategory,
    filterDeck,
    filterShortlist,
    filterTrack,
    filterVerification,
    registrations,
    searchQuery,
  ]);

  const counts = useMemo(() => {
    return {
      total: registrations.length,
      decks: registrations.filter((r) => Boolean(r.pitch_deck_path)).length,
      verified: registrations.filter((r) => r.verification_status === 'verified').length,
      round1: registrations.filter(
        (r) => r.shortlist_stage === 'round1_top80' || r.shortlist_stage === 'finale_selected'
      ).length,
      finale: registrations.filter((r) => r.shortlist_stage === 'finale_selected').length,
    };
  }, [registrations]);

  async function handleSaveDecision(e: FormEvent) {
    e.preventDefault();
    if (!reviewerProfile || !selectedReg) return;
    setSavingDecision(true);
    setErrorMsg(null);
    setNoticeMsg(null);
    try {
      const updated = await reviewRegistrationAsAdmin(reviewerProfile, selectedReg.id, {
        verification_status: reviewStatus,
        pitch_deck_verified: reviewDeckVerified,
        shortlist_stage: reviewStage,
        finale_fee_status: reviewFeeStatus,
        reviewer_notes: reviewNotes,
      });
      setRegistrations((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item))
      );
      const logs = await getAuditLogs(updated.id);
      setSelectedLogs(logs);
      setNoticeMsg(`Saved review verdict for ${updated.team_code} (${updated.team_name}).`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save verification decision.');
    } finally {
      setSavingDecision(false);
    }
  }

  async function handleDownloadDeck() {
    if (!selectedReg?.pitch_deck_path) return;
    setDownloadingDeck(true);
    setErrorMsg(null);
    try {
      const url = await getPitchDeckSignedUrl(selectedReg.pitch_deck_path);
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to fetch pitch deck signed URL.');
    } finally {
      setDownloadingDeck(false);
    }
  }

  function handleExportCsv() {
    const headers = [
      'Team Code',
      'Team Name',
      'Venture Title',
      'Category',
      'Track',
      'Institution',
      'Internal VIT-AP',
      'City',
      'State',
      'Lead Name',
      'Lead Email',
      'Lead Phone',
      'Total Members',
      'PPT Uploaded',
      'PPT Verified',
      'Verification Status',
      'Shortlist Stage',
      'Finale Fee Status',
      'Finale Payment Ref',
      'Travel Requested',
      'Hostel Requested',
    ];
    const rows = filteredRows.map((r) =>
      [
        r.team_code,
        r.team_name,
        r.venture_title,
        r.category,
        r.track_code,
        r.institution,
        r.is_internal_vitap,
        r.city,
        r.state,
        r.lead_name,
        r.lead_email,
        r.lead_phone,
        1 + (r.members?.length ?? 0),
        r.pitch_deck_name || 'None',
        r.pitch_deck_verified,
        r.verification_status,
        r.shortlist_stage,
        r.finale_fee_status,
        r.finale_payment_ref || '',
        r.needs_travel_reimbursement,
        r.needs_hostel,
      ]
        .map(escapeCsvCell)
        .join(',')
    );
    const csv = [headers.map(escapeCsvCell).join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `vlaunchpad-2027-teams-${new Date().toISOString().slice(0, 10)}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  const grantSql = user
    ? `insert into private.admin_users (user_id, email, full_name, role, designation) values ('${user.id}', '${user.email ?? ''}', 'Convener', 'super_admin', 'V-LaunchPad 2027') on conflict (user_id) do nothing;`
    : '';

  return (
    <>
      <PageHeader
        breadcrumbLabel="Verification Desk"
        title="Verification & Shortlisting Desk"
        subtitle="Faculty screening team, IIEC coordinators, and Grand Finale evaluators verify team eligibility, inspect uploaded PPT/PDF pitch decks, and advance shortlisted teams."
      />

      <section className="section-pad surface-white">
        <div className="container-editorial space-y-8">
          {authLoading ? (
            <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-8 text-sm text-[var(--text-dark-muted)]">
              Verifying administrative credentials...
            </div>
          ) : !user ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 min-w-0">
                <AuthPanel
                  title="Reviewer & Organiser Sign-In"
                  subtitle="Sign in with an authorised V-LaunchPad 2027 convener, faculty reviewer, or jury email."
                  defaultMode="signin"
                  redirectPath="/admin"
                />
              </div>
              <div className="lg:col-span-5 min-w-0 rounded-lg border border-[var(--border-light)] bg-[var(--bg-paper)] p-6 space-y-4">
                <h2 className="text-lg font-bold text-[var(--text-dark)]">
                  Verification &amp; Screening Workflow
                </h2>
                <ul className="space-y-2.5 text-sm text-[var(--text-dark-muted)] leading-relaxed">
                  <li>
                    <span className="font-semibold text-[var(--text-dark)]">1. Eligibility Verification:</span>{' '}
                    Inspect team institution, category, and roster size (up to 5 members).
                  </li>
                  <li>
                    <span className="font-semibold text-[var(--text-dark)]">2. Pitch Deck Audit:</span>{' '}
                    Download submitted .pdf / .ppt / .pptx files securely via private signed links and mark deck verification.
                  </li>
                  <li>
                    <span className="font-semibold text-[var(--text-dark)]">3. Round 1 &amp; Finale Progression:</span>{' '}
                    Advance Wadhwani faculty shortlists (Top 80) to Grand Finale teams and confirm Finale payment UTR references.
                  </li>
                </ul>
              </div>
            </div>
          ) : !reviewerProfile ? (
            <div className="rounded-lg border border-[var(--border-light-strong)] bg-[var(--bg-card)] p-6 sm:p-8 max-w-2xl space-y-5">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h2 className="text-xl font-bold text-[var(--text-dark)]">
                    Reviewer Access Required
                  </h2>
                  <p className="text-sm text-[var(--text-dark-muted)] mt-1">
                    Signed in as {user.email}, which is not yet assigned a Reviewer or Convener role.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={signOut}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-dark-muted)] hover:text-[var(--brand-accent)]"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>

              <div className="rounded-md border border-[var(--border-light)] bg-[var(--bg-paper)] p-4 space-y-2 text-xs">
                <div className="font-semibold text-[var(--text-dark)]">
                  To authorize this account as Super Admin / Reviewer in Supabase SQL Editor:
                </div>
                <pre className="overflow-x-auto rounded bg-[var(--bg-white)] border border-[var(--border-light)] p-3 font-mono-tech text-[11px] text-[var(--text-dark)]">
                  {grantSql}
                </pre>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(grantSql);
                      setCopiedSql(true);
                      window.setTimeout(() => setCopiedSql(false), 2000);
                    }}
                    className="inline-flex items-center gap-1.5 rounded border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-1.5 font-semibold text-[var(--text-dark)]"
                  >
                    <ClipboardCopy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copiedSql ? 'SQL Copied' : 'Copy SQL Grant'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={refreshReviewerProfile}
                    className="inline-flex items-center gap-1.5 rounded bg-[var(--brand-accent)] px-3 py-1.5 font-semibold text-white"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Re-check Reviewer Access</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="rounded-lg border border-[var(--border-light-strong)] bg-[var(--bg-paper)] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-bold text-[var(--text-dark)]">
                      {reviewerProfile.full_name || reviewerProfile.email} ({reviewerProfile.role})
                    </div>
                    <div className="text-xs text-[var(--text-dark-muted)]">
                      {reviewerProfile.designation || 'V-LaunchPad 2027 Verification & Screening Desk'}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={loadRegistrations}
                    disabled={loading}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3.5 py-2 text-xs font-semibold text-[var(--text-dark)] hover:border-[var(--brand-accent)]"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Refresh</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3.5 py-2 text-xs font-semibold text-[var(--text-dark)] hover:border-[var(--brand-accent)]"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Export CSV ({filteredRows.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={signOut}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3.5 py-2 text-xs font-semibold text-[var(--text-dark)]"
                  >
                    <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-4">
                  <div className="text-xs font-mono-tech text-[var(--text-dark-muted)]">
                    Total Teams
                  </div>
                  <div className="text-2xl font-bold text-[var(--text-dark)] mt-1">
                    {counts.total}
                  </div>
                </div>
                <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-4">
                  <div className="text-xs font-mono-tech text-[var(--text-dark-muted)]">
                    Decks Uploaded
                  </div>
                  <div className="text-2xl font-bold text-[var(--text-dark)] mt-1">
                    {counts.decks}
                  </div>
                </div>
                <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-4">
                  <div className="text-xs font-mono-tech text-[var(--text-dark-muted)]">
                    Verified Eligible
                  </div>
                  <div className="text-2xl font-bold text-emerald-700 mt-1">{counts.verified}</div>
                </div>
                <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-4">
                  <div className="text-xs font-mono-tech text-[var(--text-dark-muted)]">
                    Round 1 Top 80
                  </div>
                  <div className="text-2xl font-bold text-blue-700 mt-1">{counts.round1}</div>
                </div>
                <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-4">
                  <div className="text-xs font-mono-tech text-[var(--text-dark-muted)]">
                    Finale Shortlist
                  </div>
                  <div className="text-2xl font-bold text-[var(--brand-accent)] mt-1">
                    {counts.finale}
                  </div>
                </div>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-md border border-[var(--brand-accent-border)] bg-[var(--brand-accent-soft)] px-4 py-3 text-sm text-[var(--brand-accent)]"
                >
                  {errorMsg}
                </div>
              )}

              {noticeMsg && (
                <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{noticeMsg}</span>
                </div>
              )}

              <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-paper)] p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                <div className="lg:col-span-2 relative">
                  <Search
                    className="w-4 h-4 text-[var(--text-dark-muted)] absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search code, team, institution, email..."
                    className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] pl-9 pr-3 py-2 text-xs"
                  />
                </div>
                <select
                  value={filterTrack}
                  onChange={(e) => setFilterTrack(e.target.value)}
                  className="rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-2.5 py-2 text-xs"
                >
                  <option value="ALL">All Tracks</option>
                  {REGISTRATION_TRACK_OPTIONS.map((t) => (
                    <option key={t.code} value={t.code}>
                      {t.code === 'OTHER' ? 'Other' : t.code}
                    </option>
                  ))}
                </select>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-2.5 py-2 text-xs"
                >
                  <option value="ALL">All Categories</option>
                  <option value="ideation">Ideation Pitch</option>
                  <option value="startup_pitching">Start-up Pitching</option>
                  <option value="industry_stall">Industry Stall</option>
                </select>
                <select
                  value={filterVerification}
                  onChange={(e) => setFilterVerification(e.target.value)}
                  className="rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-2.5 py-2 text-xs"
                >
                  <option value="ALL">All Verification</option>
                  <option value="pending_verification">Pending</option>
                  <option value="verified">Verified</option>
                  <option value="changes_requested">Changes Requested</option>
                  <option value="rejected">Rejected</option>
                </select>
                <select
                  value={filterDeck}
                  onChange={(e) =>
                    setFilterDeck(e.target.value as 'ALL' | 'WITH_DECK' | 'NO_DECK')
                  }
                  className="rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-2.5 py-2 text-xs"
                >
                  <option value="ALL">All PPT States</option>
                  <option value="WITH_DECK">Has PPT Uploaded</option>
                  <option value="NO_DECK">Missing PPT</option>
                </select>
                <select
                  value={filterShortlist}
                  onChange={(e) => setFilterShortlist(e.target.value)}
                  className="rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-2.5 py-2 text-xs lg:col-span-2"
                >
                  <option value="ALL">All Shortlist Stages</option>
                  <option value="registered">Screening Pool</option>
                  <option value="round1_top80">Round 1 Top 80</option>
                  <option value="finale_selected">Finale Shortlisted</option>
                  <option value="not_selected">Not Advanced</option>
                </select>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 min-w-0 space-y-2.5 max-h-[760px] overflow-y-auto pr-1">
                  {filteredRows.length === 0 ? (
                    <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-6 text-sm text-[var(--text-dark-muted)]">
                      No matching team registrations found.
                    </div>
                  ) : (
                    filteredRows.map((row) => {
                      const active = row.id === selectedId;
                      return (
                        <button
                          key={row.id}
                          type="button"
                          onClick={() => setSelectedId(row.id)}
                          className={`w-full text-left rounded-lg border p-4 transition-colors space-y-2 ${
                            active
                              ? 'border-[var(--brand-accent)] bg-[var(--brand-accent-soft)]'
                              : 'border-[var(--border-light)] bg-[var(--bg-card)] hover:border-[var(--border-light-strong)]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono-tech text-xs font-semibold text-[var(--brand-accent)]">
                              {row.team_code}
                            </span>
                            <span className="font-mono-tech text-[11px] text-[var(--text-dark-muted)]">
                              {row.track_code}
                            </span>
                          </div>
                          <div className="font-bold text-sm text-[var(--text-dark)]">
                            {row.team_name}
                          </div>
                          <div className="text-xs text-[var(--text-dark-muted)] truncate">
                            {row.venture_title}
                          </div>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            <VerificationBadge status={row.verification_status} />
                            <ShortlistBadge stage={row.shortlist_stage} />
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>

                <div className="lg:col-span-7 min-w-0">
                  {!selectedReg ? (
                    <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-8 text-sm text-[var(--text-dark-muted)]">
                      Select a team on the left to inspect its submission and update verification or shortlist status.
                    </div>
                  ) : (
                    <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-6 space-y-6">
                      <div className="border-b border-[var(--border-light)] pb-4 space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono-tech text-xs font-semibold text-[var(--brand-accent)]">
                            {selectedReg.team_code}
                          </span>
                          <FinaleFeeBadge status={selectedReg.finale_fee_status} />
                        </div>
                        <h3 className="text-xl font-bold text-[var(--text-dark)]">
                          {selectedReg.team_name}: {selectedReg.venture_title}
                        </h3>
                        <p className="text-xs text-[var(--text-dark-muted)]">
                          {TRACK_LABELS[selectedReg.track_code]} | {CATEGORY_LABELS[selectedReg.category]}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                        <div>
                          <div className="text-[var(--text-dark-muted)]">Institution &amp; Origin</div>
                          <div className="font-semibold text-[var(--text-dark)] mt-0.5">
                            {selectedReg.institution} ({selectedReg.city}, {selectedReg.state})
                          </div>
                          <div className="text-[var(--text-dark-muted)] mt-0.5">
                            {selectedReg.is_internal_vitap
                              ? 'Internal VIT-AP Team'
                              : `External | Travel: ${selectedReg.needs_travel_reimbursement ? 'Yes' : 'No'} | Hostel: ${selectedReg.needs_hostel ? 'Yes' : 'No'}`}
                          </div>
                        </div>
                        <div>
                          <div className="text-[var(--text-dark-muted)]">Team Lead</div>
                          <div className="font-semibold text-[var(--text-dark)] mt-0.5">
                            {selectedReg.lead_name}
                          </div>
                          <div className="text-[var(--text-dark-muted)] mt-0.5">
                            {selectedReg.lead_email} | {selectedReg.lead_phone}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3 text-sm">
                        <div>
                          <div className="text-xs font-semibold text-[var(--text-dark-muted)]">
                            Problem Statement
                          </div>
                          <p className="text-[var(--text-dark)] mt-1 whitespace-pre-line">
                            {selectedReg.problem_statement}
                          </p>
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-[var(--text-dark-muted)]">
                            Solution &amp; Traction
                          </div>
                          <p className="text-[var(--text-dark)] mt-1 whitespace-pre-line">
                            {selectedReg.solution_summary}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-md border border-[var(--border-light)] bg-[var(--bg-paper)] p-4 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          <FileCheck2
                            className="w-5 h-5 text-[var(--brand-accent)] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <div>
                            <div className="text-sm font-semibold text-[var(--text-dark)]">
                              {selectedReg.pitch_deck_name || 'No Pitch Deck Uploaded Yet'}
                            </div>
                            <div className="text-xs text-[var(--text-dark-muted)]">
                              {selectedReg.pitch_deck_size_bytes
                                ? `${(selectedReg.pitch_deck_size_bytes / (1024 * 1024)).toFixed(2)} MB`
                                : 'Awaiting upload'}
                              {selectedReg.finale_payment_ref
                                ? ` | Finale Payment UTR: ${selectedReg.finale_payment_ref}`
                                : ''}
                            </div>
                          </div>
                        </div>
                        {selectedReg.pitch_deck_path && (
                          <button
                            type="button"
                            disabled={downloadingDeck}
                            onClick={handleDownloadDeck}
                            className="inline-flex items-center gap-1.5 rounded-md bg-[var(--text-dark)] px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90"
                          >
                            <Download className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{downloadingDeck ? 'Loading...' : 'Download / Inspect PPT'}</span>
                          </button>
                        )}
                      </div>

                      <form
                        onSubmit={handleSaveDecision}
                        className="border-t border-[var(--border-light)] pt-5 space-y-4"
                      >
                        <h4 className="text-sm font-bold text-[var(--text-dark)]">
                          Screening &amp; Verification Decision
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <label className="block text-xs font-semibold mb-1">
                              Eligibility Status
                            </label>
                            <select
                              value={reviewStatus}
                              onChange={(e) =>
                                setReviewStatus(e.target.value as VerificationStatus)
                              }
                              className="w-full rounded border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-2.5 py-2 text-xs"
                            >
                              <option value="pending_verification">Pending Verification</option>
                              <option value="verified">Verified Eligible</option>
                              <option value="changes_requested">Changes Requested</option>
                              <option value="rejected">Rejected / Ineligible</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold mb-1">
                              Shortlist Stage
                            </label>
                            <select
                              value={reviewStage}
                              onChange={(e) => setReviewStage(e.target.value as ShortlistStage)}
                              className="w-full rounded border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-2.5 py-2 text-xs"
                            >
                              <option value="registered">Screening Pool</option>
                              <option value="round1_top80">Round 1 Shortlisted (Top 80)</option>
                              <option value="finale_selected">Grand Finale Shortlist</option>
                              <option value="not_selected">Not Advanced</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold mb-1">
                              Finale Fee Status
                            </label>
                            <select
                              value={reviewFeeStatus}
                              onChange={(e) =>
                                setReviewFeeStatus(e.target.value as FinaleFeeStatus)
                              }
                              className="w-full rounded border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-2.5 py-2 text-xs"
                            >
                              <option value="not_applicable">Zero Upfront Fee</option>
                              <option value="pending">Finale Fee Pending</option>
                              <option value="submitted">Reference Submitted</option>
                              <option value="verified">Finale Fee Verified</option>
                            </select>
                          </div>
                        </div>

                        <label className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-dark)]">
                          <input
                            type="checkbox"
                            checked={reviewDeckVerified}
                            onChange={(e) => setReviewDeckVerified(e.target.checked)}
                          />
                          <span>Mark Uploaded Pitch Deck as Verified &amp; Evaluable</span>
                        </label>

                        <div>
                          <label className="block text-xs font-semibold mb-1">
                            Reviewer Remarks (Visible to Team in Portal)
                          </label>
                          <textarea
                            rows={2}
                            value={reviewNotes}
                            onChange={(e) => setReviewNotes(e.target.value)}
                            placeholder="Optional instructions for deck revisions, missing ID checks, or shortlist remarks..."
                            className="w-full rounded border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-2 text-xs"
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={savingDecision}
                          className="rounded-md bg-[var(--brand-accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-accent-dark)] transition-colors disabled:opacity-60"
                        >
                          {savingDecision ? 'Saving Decision...' : 'Save Verification Decision'}
                        </button>
                      </form>

                      {selectedLogs.length > 0 && (
                        <div className="border-t border-[var(--border-light)] pt-4 space-y-2">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-dark)]">
                            <History className="w-3.5 h-3.5 text-[var(--brand-accent)]" aria-hidden="true" />
                            <span>Audit History ({selectedLogs.length})</span>
                          </div>
                          <ul className="space-y-1.5 max-h-48 overflow-y-auto text-xs">
                            {selectedLogs.map((log) => (
                              <li
                                key={log.id}
                                className="rounded border border-[var(--border-light)] bg-[var(--bg-paper)] px-3 py-2"
                              >
                                <span className="font-mono-tech font-semibold text-[var(--brand-accent)]">
                                  {log.action}
                                </span>{' '}
                                by {log.actor_label} ({new Date(log.created_at).toLocaleString()}):{' '}
                                {log.details}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
