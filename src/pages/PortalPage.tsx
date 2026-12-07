import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Download,
  FileUp,
  History,
  LogOut,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { AuthPanel } from '@/components/portal/AuthPanel';
import {
  FinaleFeeBadge,
  ShortlistBadge,
  VerificationBadge,
} from '@/components/portal/StatusBadges';
import { useAuth } from '@/contexts/AuthContext';
import { COMPETITION_TRACKS } from '@/data/competition';
import type {
  AuditLogRow,
  ParticipationCategory,
  RegistrationRow,
  TeamMemberInput,
  TrackCode,
} from '@/lib/database.types';
import {
  CATEGORY_LABELS,
  getAuditLogs,
  getMyRegistration,
  getPitchDeckSignedUrl,
  submitFinalePaymentReference,
  TRACK_LABELS,
  updateMyRegistration,
  uploadTeamPitchDeck,
} from '@/services/launchpadDb';
import { usePageMeta } from '@/utils/seo';

export default function PortalPage() {
  usePageMeta({
    title: 'Team Portal & PPT Upload',
    description:
      'Upload or update your V-LaunchPad 2027 pitch deck, check verification status, and track Round 1 and Grand Finale shortlisting.',
    path: '/portal',
  });
  const { user, reviewerProfile, loading: authLoading, signOut } = useAuth();

  const [registration, setRegistration] = useState<RegistrationRow | null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditLogRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [noticeMsg, setNoticeMsg] = useState<string | null>(null);

  const [uploadingDeck, setUploadingDeck] = useState(false);
  const [downloadingDeck, setDownloadingDeck] = useState(false);
  const [paymentRef, setPaymentRef] = useState('');
  const [submittingPayment, setSubmittingPayment] = useState(false);

  const [editingProfile, setEditingProfile] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [editTeamName, setEditTeamName] = useState('');
  const [editVentureTitle, setEditVentureTitle] = useState('');
  const [editInstitution, setEditInstitution] = useState('');
  const [editIsInternal, setEditIsInternal] = useState(false);
  const [editCity, setEditCity] = useState('');
  const [editState, setEditState] = useState('');
  const [editTrack, setEditTrack] = useState<TrackCode>('TRK-01');
  const [editCategory, setEditCategory] = useState<ParticipationCategory>('ideation');
  const [editProblem, setEditProblem] = useState('');
  const [editSolution, setEditSolution] = useState('');
  const [editTravel, setEditTravel] = useState(false);
  const [editHostel, setEditHostel] = useState(false);
  const [editLeadName, setEditLeadName] = useState('');
  const [editLeadPhone, setEditLeadPhone] = useState('');
  const [editLeadDegree, setEditLeadDegree] = useState('');
  const [editMembers, setEditMembers] = useState<TeamMemberInput[]>([]);

  const hydrateEditFields = useCallback((reg: RegistrationRow) => {
    setEditTeamName(reg.team_name);
    setEditVentureTitle(reg.venture_title);
    setEditInstitution(reg.institution);
    setEditIsInternal(reg.is_internal_vitap);
    setEditCity(reg.city);
    setEditState(reg.state);
    setEditTrack(reg.track_code);
    setEditCategory(reg.category);
    setEditProblem(reg.problem_statement);
    setEditSolution(reg.solution_summary);
    setEditTravel(reg.needs_travel_reimbursement);
    setEditHostel(reg.needs_hostel);
    setEditLeadName(reg.lead_name);
    setEditLeadPhone(reg.lead_phone);
    setEditLeadDegree(reg.lead_degree_year);
    setEditMembers(Array.isArray(reg.members) ? reg.members : []);
    setPaymentRef(reg.finale_payment_ref ?? '');
  }, []);

  const loadPortal = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const reg = await getMyRegistration(user.id);
      setRegistration(reg);
      if (reg) {
        hydrateEditFields(reg);
        const logs = await getAuditLogs(reg.id);
        setAuditLogs(logs);
      } else {
        setAuditLogs([]);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load portal data.');
    } finally {
      setLoading(false);
    }
  }, [hydrateEditFields, user]);

  useEffect(() => {
    loadPortal();
  }, [loadPortal]);

  async function handleDeckUpload(file: File | null) {
    if (!file || !user || !registration) return;
    setErrorMsg(null);
    setNoticeMsg(null);
    setUploadingDeck(true);
    try {
      const updated = await uploadTeamPitchDeck(user, registration, file);
      setRegistration(updated);
      setNoticeMsg(`Pitch deck "${file.name}" uploaded securely to V-LaunchPad storage.`);
      const logs = await getAuditLogs(updated.id);
      setAuditLogs(logs);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to upload pitch deck.');
    } finally {
      setUploadingDeck(false);
    }
  }

  async function handleDownloadDeck() {
    if (!registration?.pitch_deck_path) return;
    setErrorMsg(null);
    setDownloadingDeck(true);
    try {
      const signedUrl = await getPitchDeckSignedUrl(registration.pitch_deck_path);
      window.open(signedUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to fetch pitch deck link.');
    } finally {
      setDownloadingDeck(false);
    }
  }

  async function handlePaymentSubmit(e: FormEvent) {
    e.preventDefault();
    if (!user || !registration) return;
    setErrorMsg(null);
    setNoticeMsg(null);
    setSubmittingPayment(true);
    try {
      const updated = await submitFinalePaymentReference(user, registration, paymentRef);
      setRegistration(updated);
      setNoticeMsg('Finale payment reference saved and queued for verification.');
      const logs = await getAuditLogs(updated.id);
      setAuditLogs(logs);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit payment reference.');
    } finally {
      setSubmittingPayment(false);
    }
  }

  async function handleSaveProfile(e: FormEvent) {
    e.preventDefault();
    if (!user || !registration) return;
    setErrorMsg(null);
    setNoticeMsg(null);
    setSavingProfile(true);
    try {
      const cleanedMembers = editMembers
        .filter((m) => m.name.trim().length > 0)
        .map((m) => ({
          name: m.name.trim(),
          email: m.email.trim(),
          phone: m.phone.trim(),
          role: m.role.trim() || 'Member',
          degreeYear: m.degreeYear.trim(),
        }));

      const updated = await updateMyRegistration(user, registration.id, {
        team_name: editTeamName.trim(),
        institution: editInstitution.trim(),
        is_internal_vitap: editIsInternal,
        city: editCity.trim(),
        state: editState.trim(),
        track_code: editTrack,
        category: editCategory,
        venture_title: editVentureTitle.trim(),
        problem_statement: editProblem.trim(),
        solution_summary: editSolution.trim(),
        needs_travel_reimbursement: !editIsInternal && editTravel,
        needs_hostel: !editIsInternal && editHostel,
        lead_name: editLeadName.trim(),
        lead_phone: editLeadPhone.trim(),
        lead_degree_year: editLeadDegree.trim(),
        members: cleanedMembers,
      });
      setRegistration(updated);
      setEditingProfile(false);
      setNoticeMsg('Team registration details updated.');
      const logs = await getAuditLogs(updated.id);
      setAuditLogs(logs);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not update team profile.');
    } finally {
      setSavingProfile(false);
    }
  }

  return (
    <>
      <PageHeader
        breadcrumbLabel="Team Portal"
        title="Team Portal & PPT Upload"
        subtitle="Check your live verification status, upload or replace your pitch deck (.pdf, .ppt, .pptx), track Round 1 and Grand Finale progression, and confirm Finale logistics."
      />

      <section className="section-pad surface-white">
        <div className="container-editorial space-y-8">
          {authLoading || loading ? (
            <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-8 text-sm text-[var(--text-dark-muted)]">
              Loading your V-LaunchPad 2027 Team Portal...
            </div>
          ) : !user ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 min-w-0">
                <AuthPanel
                  title="Sign In to Your Team Portal"
                  subtitle="Use the email and password created during V-LaunchPad 2027 registration."
                  defaultMode="signin"
                  redirectPath="/portal"
                />
              </div>
              <div className="lg:col-span-5 min-w-0 rounded-lg border border-[var(--border-light)] bg-[var(--bg-paper)] p-6 space-y-4">
                <h2 className="text-lg font-bold text-[var(--text-dark)]">
                  New Team Joining V-LaunchPad 2027?
                </h2>
                <p className="text-sm text-[var(--text-dark-muted)] leading-relaxed">
                  Register your venture first to generate an official team code (VLP27-XXXX) and unlock encrypted pitch deck uploads.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2 rounded-md bg-[var(--brand-accent)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-accent-dark)] transition-colors"
                  >
                    Go to Team Registration
                  </Link>
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-2 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-4 py-2.5 text-sm font-semibold text-[var(--text-dark)] hover:border-[var(--brand-accent)]"
                  >
                    Reviewer Verification Desk
                  </Link>
                </div>
              </div>
            </div>
          ) : !registration ? (
            <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-8 space-y-4 max-w-2xl">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <h2 className="text-xl font-bold text-[var(--text-dark)]">
                  No Team Registration Linked Yet
                </h2>
                <button
                  type="button"
                  onClick={signOut}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-dark-muted)] hover:text-[var(--brand-accent)]"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sign Out ({user.email})</span>
                </button>
              </div>
              <p className="text-sm text-[var(--text-dark-muted)] leading-relaxed">
                Signed in as {user.email}. Complete your initial venture submission to unlock pitch deck uploads and verification tracking.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--brand-accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-accent-dark)] transition-colors"
                >
                  Complete Team Registration
                </Link>
                {reviewerProfile && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-2 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-5 py-2.5 text-sm font-semibold text-[var(--text-dark)]"
                  >
                    Open Reviewer Verification Desk
                  </Link>
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="rounded-lg border border-[var(--border-light-strong)] bg-[var(--bg-paper)] p-6 sm:p-8 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="font-mono-tech text-xs font-semibold text-[var(--brand-accent)]">
                    {registration.team_code}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-dark)] mt-1">
                    {registration.team_name}
                  </h2>
                  <p className="text-sm text-[var(--text-dark-muted)] mt-1">
                    {registration.venture_title} ({registration.track_code}: {TRACK_LABELS[registration.track_code]})
                  </p>
                  <p className="text-xs text-[var(--text-dark-muted)] mt-1">
                    {CATEGORY_LABELS[registration.category]}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {reviewerProfile && (
                    <Link
                      to="/admin"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--brand-accent-border)] bg-[var(--brand-accent-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--brand-accent)]"
                    >
                      Verification Desk ({reviewerProfile.role})
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={signOut}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3.5 py-2 text-xs font-semibold text-[var(--text-dark)] hover:border-[var(--brand-accent)]"
                  >
                    <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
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

              {registration.reviewer_notes && (
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-bold text-amber-900">
                      Reviewer Note from Screening Committee
                    </div>
                    <p className="text-sm text-amber-800 mt-1 whitespace-pre-line">
                      {registration.reviewer_notes}
                    </p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-5 space-y-2">
                  <div className="text-xs font-mono-tech text-[var(--text-dark-muted)]">
                    Eligibility &amp; Profile
                  </div>
                  <VerificationBadge status={registration.verification_status} />
                </div>
                <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-5 space-y-2">
                  <div className="text-xs font-mono-tech text-[var(--text-dark-muted)]">
                    Pitch Deck Review
                  </div>
                  <div className="text-sm font-semibold text-[var(--text-dark)]">
                    {registration.pitch_deck_verified
                      ? 'Deck Verified by Reviewer'
                      : registration.pitch_deck_path
                        ? 'Uploaded (Pending Verification)'
                        : 'Pending Upload'}
                  </div>
                </div>
                <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-5 space-y-2">
                  <div className="text-xs font-mono-tech text-[var(--text-dark-muted)]">
                    Shortlist Stage
                  </div>
                  <ShortlistBadge stage={registration.shortlist_stage} />
                </div>
                <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-5 space-y-2">
                  <div className="text-xs font-mono-tech text-[var(--text-dark-muted)]">
                    Finale Fee Status
                  </div>
                  <FinaleFeeBadge status={registration.finale_fee_status} />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 min-w-0 space-y-6">
                  <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-6 space-y-5">
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div>
                        <h3 className="text-xl font-bold text-[var(--text-dark)]">
                          Pitch Deck Submission (PPT / PPTX / PDF)
                        </h3>
                        <p className="text-sm text-[var(--text-dark-muted)] mt-1">
                          Upload your Round 1 evaluation deck (up to 25 MB). Uploading a new file replaces your previous submission.
                        </p>
                      </div>
                      {registration.pitch_deck_verified && (
                        <span className="inline-flex items-center gap-1.5 rounded border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Verified</span>
                        </span>
                      )}
                    </div>

                    {registration.pitch_deck_path ? (
                      <div className="rounded-md border border-[var(--border-light)] bg-[var(--bg-paper)] p-4 flex flex-wrap items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="text-sm font-semibold text-[var(--text-dark)] break-all">
                            {registration.pitch_deck_name || 'pitch-deck'}
                          </div>
                          <div className="text-xs text-[var(--text-dark-muted)]">
                            {registration.pitch_deck_size_bytes
                              ? `${(registration.pitch_deck_size_bytes / (1024 * 1024)).toFixed(2)} MB`
                              : 'Uploaded'}{' '}
                            {registration.pitch_deck_uploaded_at
                              ? `| Uploaded ${new Date(registration.pitch_deck_uploaded_at).toLocaleString()}`
                              : ''}
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={downloadingDeck}
                          onClick={handleDownloadDeck}
                          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3.5 py-2 text-xs font-semibold text-[var(--text-dark)] hover:border-[var(--brand-accent)]"
                        >
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{downloadingDeck ? 'Preparing Link...' : 'View / Download'}</span>
                        </button>
                      </div>
                    ) : (
                      <div className="rounded-md border border-dashed border-[var(--border-light-strong)] bg-[var(--bg-paper)] p-5 text-sm text-[var(--text-dark-muted)]">
                        No pitch deck uploaded yet. Upload your presentation below to enter Round 1 faculty screening.
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      <label
                        htmlFor="portal-deck-upload"
                        className={`inline-flex items-center gap-2 rounded-md bg-[var(--brand-accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-accent-dark)] transition-colors cursor-pointer ${
                          uploadingDeck ? 'opacity-60 pointer-events-none' : ''
                        }`}
                      >
                        <FileUp className="w-4 h-4" aria-hidden="true" />
                        <span>
                          {uploadingDeck
                            ? 'Uploading to Encrypted Storage...'
                            : registration.pitch_deck_path
                              ? 'Upload Replacement Deck'
                              : 'Upload Pitch Deck (.pdf / .ppt / .pptx)'}
                        </span>
                      </label>
                      <input
                        id="portal-deck-upload"
                        type="file"
                        accept=".pdf,.ppt,.pptx,application/pdf,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation"
                        onChange={(e) => {
                          const f = e.target.files?.[0] ?? null;
                          e.target.value = '';
                          handleDeckUpload(f);
                        }}
                        className="sr-only"
                      />
                    </div>
                  </div>

                  {(registration.shortlist_stage === 'finale_selected' ||
                    registration.finale_fee_status !== 'not_applicable') && (
                    <div className="rounded-lg border border-[var(--brand-accent-border)] bg-[var(--bg-card)] p-6 space-y-4">
                      <h3 className="text-lg font-bold text-[var(--text-dark)]">
                        Grand Finale Fee Confirmation
                      </h3>
                      <p className="text-sm text-[var(--text-dark-muted)]">
                        Congratulations on advancing to the Grand Finale! Submit your transaction UTR / payment reference below so our Verification Desk can confirm your slot.
                      </p>
                      <form onSubmit={handlePaymentSubmit} className="flex flex-wrap gap-3">
                        <input
                          type="text"
                          required
                          minLength={4}
                          disabled={registration.finale_fee_status === 'verified'}
                          value={paymentRef}
                          onChange={(e) => setPaymentRef(e.target.value)}
                          placeholder="Enter UTR / Transaction Reference ID"
                          className="flex-1 min-w-[220px] rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3.5 py-2.5 text-sm"
                        />
                        {registration.finale_fee_status !== 'verified' && (
                          <button
                            type="submit"
                            disabled={submittingPayment}
                            className="rounded-md bg-[var(--brand-accent)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-accent-dark)] transition-colors disabled:opacity-60"
                          >
                            {submittingPayment ? 'Saving...' : 'Submit Reference'}
                          </button>
                        )}
                      </form>
                    </div>
                  )}

                  <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-6 space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-xl font-bold text-[var(--text-dark)]">
                        Team Roster &amp; Venture Details
                      </h3>
                      <button
                        type="button"
                        onClick={() => setEditingProfile((prev) => !prev)}
                        className="text-xs font-semibold text-[var(--brand-accent)] underline"
                      >
                        {editingProfile ? 'Cancel Edit' : 'Edit Team Details'}
                      </button>
                    </div>

                    {!editingProfile ? (
                      <div className="space-y-4 text-sm">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <div className="text-xs text-[var(--text-dark-muted)]">Institution</div>
                            <div className="font-semibold text-[var(--text-dark)]">
                              {registration.institution} ({registration.city}, {registration.state})
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-[var(--text-dark-muted)]">Logistics Requests</div>
                            <div className="font-semibold text-[var(--text-dark)]">
                              {registration.is_internal_vitap
                                ? 'Internal VIT-AP Team'
                                : `Travel: ${registration.needs_travel_reimbursement ? 'Requested' : 'No'} | Hostel: ${registration.needs_hostel ? 'Requested' : 'No'}`}
                            </div>
                          </div>
                        </div>

                        <div>
                          <div className="text-xs text-[var(--text-dark-muted)] mb-1">
                            Problem Statement
                          </div>
                          <p className="text-[var(--text-dark)] leading-relaxed whitespace-pre-line">
                            {registration.problem_statement}
                          </p>
                        </div>

                        <div>
                          <div className="text-xs text-[var(--text-dark-muted)] mb-1">
                            Solution &amp; Traction
                          </div>
                          <p className="text-[var(--text-dark)] leading-relaxed whitespace-pre-line">
                            {registration.solution_summary}
                          </p>
                        </div>

                        <div>
                          <div className="text-xs text-[var(--text-dark-muted)] mb-2">
                            Members ({1 + (registration.members?.length ?? 0)} / 5)
                          </div>
                          <div className="space-y-2">
                            <div className="rounded border border-[var(--border-light)] bg-[var(--bg-paper)] px-3.5 py-2.5">
                              <span className="font-semibold text-[var(--text-dark)]">
                                {registration.lead_name}
                              </span>{' '}
                              <span className="text-xs text-[var(--brand-accent)] font-mono-tech">
                                (Team Lead)
                              </span>
                              <div className="text-xs text-[var(--text-dark-muted)] mt-0.5">
                                {registration.lead_email} | {registration.lead_phone}
                                {registration.lead_degree_year ? ` | ${registration.lead_degree_year}` : ''}
                              </div>
                            </div>
                            {(registration.members ?? []).map((member, idx) => (
                              <div
                                key={idx}
                                className="rounded border border-[var(--border-light)] bg-[var(--bg-paper)] px-3.5 py-2.5"
                              >
                                <span className="font-semibold text-[var(--text-dark)]">
                                  {member.name}
                                </span>{' '}
                                <span className="text-xs text-[var(--text-dark-muted)]">
                                  ({member.role || 'Member'})
                                </span>
                                <div className="text-xs text-[var(--text-dark-muted)] mt-0.5">
                                  {[member.email, member.phone, member.degreeYear]
                                    .filter(Boolean)
                                    .join(' | ')}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleSaveProfile} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-semibold mb-1">Team Name</label>
                            <input
                              type="text"
                              required
                              value={editTeamName}
                              onChange={(e) => setEditTeamName(e.target.value)}
                              className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-2 text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold mb-1">Venture Title</label>
                            <input
                              type="text"
                              required
                              value={editVentureTitle}
                              onChange={(e) => setEditVentureTitle(e.target.value)}
                              className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-2 text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold mb-1">Track</label>
                            <select
                              value={editTrack}
                              onChange={(e) => setEditTrack(e.target.value as TrackCode)}
                              className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-2 text-sm"
                            >
                              {COMPETITION_TRACKS.map((track) => (
                                <option key={track.code} value={track.code}>
                                  {track.code}: {track.name}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold mb-1">Category</label>
                            <select
                              value={editCategory}
                              onChange={(e) =>
                                setEditCategory(e.target.value as ParticipationCategory)
                              }
                              className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-2 text-sm"
                            >
                              <option value="ideation">Ideation Pitch</option>
                              <option value="startup_pitching">Start-up Pitching &amp; Expo</option>
                              <option value="industry_stall">Industry Stalls &amp; Innovations</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input
                            type="text"
                            required
                            value={editInstitution}
                            onChange={(e) => setEditInstitution(e.target.value)}
                            placeholder="Institution"
                            className="rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-2 text-sm"
                          />
                          <input
                            type="text"
                            required
                            value={editCity}
                            onChange={(e) => setEditCity(e.target.value)}
                            placeholder="City"
                            className="rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-2 text-sm"
                          />
                          <input
                            type="text"
                            required
                            value={editState}
                            onChange={(e) => setEditState(e.target.value)}
                            placeholder="State"
                            className="rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-2 text-sm"
                          />
                        </div>

                        {!editIsInternal && (
                          <div className="flex flex-wrap gap-5 text-sm">
                            <label className="inline-flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={editTravel}
                                onChange={(e) => setEditTravel(e.target.checked)}
                              />
                              <span>Travel Reimbursement Needed</span>
                            </label>
                            <label className="inline-flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={editHostel}
                                onChange={(e) => setEditHostel(e.target.checked)}
                              />
                              <span>Hostel Accommodation Needed</span>
                            </label>
                          </div>
                        )}

                        <textarea
                          rows={3}
                          required
                          minLength={20}
                          value={editProblem}
                          onChange={(e) => setEditProblem(e.target.value)}
                          placeholder="Problem statement"
                          className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-2 text-sm"
                        />
                        <textarea
                          rows={3}
                          required
                          minLength={20}
                          value={editSolution}
                          onChange={(e) => setEditSolution(e.target.value)}
                          placeholder="Solution summary"
                          className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-2 text-sm"
                        />

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input
                            type="text"
                            required
                            value={editLeadName}
                            onChange={(e) => setEditLeadName(e.target.value)}
                            placeholder="Team Lead Name"
                            className="rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-2 text-sm"
                          />
                          <input
                            type="tel"
                            required
                            value={editLeadPhone}
                            onChange={(e) => setEditLeadPhone(e.target.value)}
                            placeholder="Team Lead Phone"
                            className="rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-2 text-sm"
                          />
                          <input
                            type="text"
                            value={editLeadDegree}
                            onChange={(e) => setEditLeadDegree(e.target.value)}
                            placeholder="Program & Year"
                            className="rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-2 text-sm"
                          />
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold">Additional Members</span>
                            <button
                              type="button"
                              disabled={editMembers.length >= 4}
                              onClick={() =>
                                setEditMembers((prev) => [
                                  ...prev,
                                  { name: '', email: '', phone: '', role: 'Member', degreeYear: '' },
                                ])
                              }
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-accent)] disabled:opacity-50"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Add Member</span>
                            </button>
                          </div>
                          {editMembers.map((member, idx) => (
                            <div
                              key={idx}
                              className="grid grid-cols-1 sm:grid-cols-5 gap-2 items-center"
                            >
                              <input
                                type="text"
                                placeholder="Name"
                                value={member.name}
                                onChange={(e) =>
                                  setEditMembers((prev) =>
                                    prev.map((m, i) =>
                                      i === idx ? { ...m, name: e.target.value } : m
                                    )
                                  )
                                }
                                className="rounded border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-2.5 py-1.5 text-xs"
                              />
                              <input
                                type="email"
                                placeholder="Email"
                                value={member.email}
                                onChange={(e) =>
                                  setEditMembers((prev) =>
                                    prev.map((m, i) =>
                                      i === idx ? { ...m, email: e.target.value } : m
                                    )
                                  )
                                }
                                className="rounded border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-2.5 py-1.5 text-xs"
                              />
                              <input
                                type="tel"
                                placeholder="Phone"
                                value={member.phone}
                                onChange={(e) =>
                                  setEditMembers((prev) =>
                                    prev.map((m, i) =>
                                      i === idx ? { ...m, phone: e.target.value } : m
                                    )
                                  )
                                }
                                className="rounded border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-2.5 py-1.5 text-xs"
                              />
                              <input
                                type="text"
                                placeholder="Program / Year"
                                value={member.degreeYear}
                                onChange={(e) =>
                                  setEditMembers((prev) =>
                                    prev.map((m, i) =>
                                      i === idx ? { ...m, degreeYear: e.target.value } : m
                                    )
                                  )
                                }
                                className="rounded border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-2.5 py-1.5 text-xs"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  setEditMembers((prev) => prev.filter((_, i) => i !== idx))
                                }
                                className="inline-flex items-center gap-1 text-xs text-[var(--brand-accent)]"
                              >
                                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Remove</span>
                              </button>
                            </div>
                          ))}
                        </div>

                        <button
                          type="submit"
                          disabled={savingProfile}
                          className="rounded-md bg-[var(--brand-accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-accent-dark)] transition-colors disabled:opacity-60"
                        >
                          {savingProfile ? 'Saving Changes...' : 'Save Updated Profile'}
                        </button>
                      </form>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5 min-w-0 space-y-6">
                  <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-paper)] p-6 space-y-4">
                    <div className="flex items-center gap-2 text-base font-bold text-[var(--text-dark)]">
                      <History className="w-4 h-4 text-[var(--brand-accent)]" aria-hidden="true" />
                      <span>Verification &amp; Activity Log</span>
                    </div>

                    {auditLogs.length === 0 ? (
                      <p className="text-xs text-[var(--text-dark-muted)]">
                        Activity events will appear here as you upload pitch decks and receive screening reviews.
                      </p>
                    ) : (
                      <ul className="space-y-3">
                        {auditLogs.map((log) => (
                          <li
                            key={log.id}
                            className="rounded border border-[var(--border-light)] bg-[var(--bg-white)] p-3 text-xs space-y-1"
                          >
                            <div className="flex items-center justify-between gap-2 font-mono-tech text-[var(--text-dark-muted)]">
                              <span className="uppercase font-semibold text-[var(--brand-accent)]">
                                {log.action.replace(/_/g, ' ')}
                              </span>
                              <span>{new Date(log.created_at).toLocaleString()}</span>
                            </div>
                            <div className="text-[var(--text-dark)]">{log.details}</div>
                            <div className="text-[var(--text-dark-muted)]">By {log.actor_label}</div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
