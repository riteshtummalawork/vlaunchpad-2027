import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  FileUp,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { AuthPanel } from '@/components/portal/AuthPanel';
import { useAuth } from '@/contexts/AuthContext';
import { COMPETITION_TRACKS } from '@/data/competition';
import type {
  ParticipationCategory,
  PortalMetricsRow,
  RegistrationRow,
  TeamMemberInput,
  TrackCode,
} from '@/lib/database.types';
import {
  CATEGORY_LABELS,
  createRegistration,
  fetchPortalMetrics,
  getMyRegistration,
  uploadTeamPitchDeck,
  validateDeckFile,
} from '@/services/launchpadDb';
import { usePageMeta } from '@/utils/seo';

const EMPTY_MEMBER: TeamMemberInput = {
  name: '',
  email: '',
  phone: '',
  role: 'Co-Founder',
  degreeYear: '',
};

export default function RegisterPage() {
  usePageMeta({
    title: 'Team Registration',
    description:
      'Register your student startup or ideation team (up to 5 members) for V-LaunchPad 2027 and upload your pitch deck through the Team Portal.',
    path: '/register',
  });
  const { user, loading: authLoading, signOut } = useAuth();

  const [metrics, setMetrics] = useState<PortalMetricsRow | null>(null);
  const [existingReg, setExistingReg] = useState<RegistrationRow | null>(null);
  const [regLoading, setRegLoading] = useState(false);

  const [category, setCategory] = useState<ParticipationCategory>('ideation');
  const [trackCode, setTrackCode] = useState<TrackCode>('TRK-01');
  const [teamName, setTeamName] = useState('');
  const [ventureTitle, setVentureTitle] = useState('');
  const [institution, setInstitution] = useState('');
  const [isInternalVitap, setIsInternalVitap] = useState(false);
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('Andhra Pradesh');
  const [problemStatement, setProblemStatement] = useState('');
  const [solutionSummary, setSolutionSummary] = useState('');
  const [needsTravel, setNeedsTravel] = useState(false);
  const [needsHostel, setNeedsHostel] = useState(false);

  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadDegreeYear, setLeadDegreeYear] = useState('');
  const [members, setMembers] = useState<TeamMemberInput[]>([]);
  const [deckFile, setDeckFile] = useState<File | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successReg, setSuccessReg] = useState<RegistrationRow | null>(null);

  useEffect(() => {
    fetchPortalMetrics().then(setMetrics);
  }, []);

  useEffect(() => {
    if (!user) {
      setExistingReg(null);
      return;
    }
    const fullNameMeta =
      typeof user.user_metadata?.full_name === 'string'
        ? user.user_metadata.full_name
        : typeof user.user_metadata?.name === 'string'
          ? user.user_metadata.name
          : '';
    if (fullNameMeta) {
      setLeadName((prev) => prev || fullNameMeta);
    }
    setLeadEmail((prev) => prev || user.email || '');
    setRegLoading(true);
    getMyRegistration(user.id)
      .then((reg) => setExistingReg(reg))
      .catch(() => {})
      .finally(() => setRegLoading(false));
  }, [user]);

  function addMember() {
    if (members.length >= 4) return;
    setMembers((prev) => [...prev, { ...EMPTY_MEMBER }]);
  }

  function updateMember(index: number, field: keyof TeamMemberInput, value: string) {
    setMembers((prev) =>
      prev.map((m, idx) => (idx === index ? { ...m, [field]: value } : m))
    );
  }

  function removeMember(index: number) {
    setMembers((prev) => prev.filter((_, idx) => idx !== index));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!user) return;
    setErrorMsg(null);

    if (deckFile) {
      const deckErr = validateDeckFile(deckFile);
      if (deckErr) {
        setErrorMsg(deckErr);
        return;
      }
    }

    const cleanedMembers = members
      .filter((m) => m.name.trim().length > 0)
      .map((m) => ({
        name: m.name.trim(),
        email: m.email.trim(),
        phone: m.phone.trim(),
        role: m.role.trim() || 'Member',
        degreeYear: m.degreeYear.trim(),
      }));

    setSubmitting(true);
    try {
      let created = await createRegistration(user, {
        team_name: teamName.trim(),
        institution: isInternalVitap && !institution.trim()
          ? 'VIT-AP University, Amaravati'
          : institution.trim(),
        is_internal_vitap: isInternalVitap,
        city: city.trim(),
        state: stateName.trim(),
        track_code: trackCode,
        category,
        venture_title: ventureTitle.trim(),
        problem_statement: problemStatement.trim(),
        solution_summary: solutionSummary.trim(),
        needs_travel_reimbursement: !isInternalVitap && needsTravel,
        needs_hostel: !isInternalVitap && needsHostel,
        lead_name: leadName.trim(),
        lead_email: leadEmail.trim().toLowerCase(),
        lead_phone: leadPhone.trim(),
        lead_degree_year: leadDegreeYear.trim(),
        members: cleanedMembers,
      });

      if (deckFile) {
        created = await uploadTeamPitchDeck(user, created, deckFile);
      }

      setExistingReg(created);
      setSuccessReg(created);
      fetchPortalMetrics().then(setMetrics);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save team registration.');
    } finally {
      setSubmitting(false);
    }
  }

  const activeReg = successReg ?? existingReg;

  return (
    <>
      <PageHeader
        breadcrumbLabel="Registration"
        title="Register Your Team"
        subtitle="Submit your startup or ideation team (up to 5 members), select one of the 5 thematic tracks, and upload your pitch deck through your verified V-LaunchPad 2027 Team Portal."
      />

      <section className="section-pad surface-white border-b border-[var(--border-light)]">
        <div className="container-editorial space-y-10">
          {metrics && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-paper)] p-4">
                <div className="font-mono-tech text-xs text-[var(--text-dark-muted)]">
                  Live Teams Registered
                </div>
                <div className="text-2xl font-bold text-[var(--text-dark)] mt-1">
                  {metrics.total_teams}
                </div>
              </div>
              <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-paper)] p-4">
                <div className="font-mono-tech text-xs text-[var(--text-dark-muted)]">
                  Pitch Decks Uploaded
                </div>
                <div className="text-2xl font-bold text-[var(--text-dark)] mt-1">
                  {metrics.decks_uploaded}
                </div>
              </div>
              <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-paper)] p-4">
                <div className="font-mono-tech text-xs text-[var(--text-dark-muted)]">
                  Verified Eligible
                </div>
                <div className="text-2xl font-bold text-[var(--brand-accent)] mt-1">
                  {metrics.verified_teams}
                </div>
              </div>
              <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-paper)] p-4">
                <div className="font-mono-tech text-xs text-[var(--text-dark-muted)]">
                  Finale Shortlisted
                </div>
                <div className="text-2xl font-bold text-[var(--text-dark)] mt-1">
                  {metrics.finale_shortlisted}
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 min-w-0 space-y-5">
              <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-paper)] p-6 space-y-4">
                <h2 className="text-lg font-bold text-[var(--text-dark)]">
                  Portal Submission Workflow
                </h2>
                <ol className="space-y-3 text-sm text-[var(--text-dark-muted)]">
                  <li>
                    <span className="font-semibold text-[var(--text-dark)]">1. Create Team Account:</span>{' '}
                    One verified account manages your entire team profile, deck revisions, and shortlist updates.
                  </li>
                  <li>
                    <span className="font-semibold text-[var(--text-dark)]">2. Zero Initial Fee:</span>{' '}
                    Online Round 1 and Round 2 screening are free for all internal and external student innovators.
                  </li>
                  <li>
                    <span className="font-semibold text-[var(--text-dark)]">3. Upload PPT in Portal:</span>{' '}
                    Upload or update your .pdf / .ppt / .pptx deck anytime before Round 1 evaluation closes.
                  </li>
                  <li>
                    <span className="font-semibold text-[var(--text-dark)]">4. Verification & Shortlist:</span>{' '}
                    Track eligibility review, Round 1 (Top 80) progression, and Grand Finale selection directly on{' '}
                    <Link to="/portal" className="text-[var(--brand-accent)] font-semibold underline">
                      Team Portal
                    </Link>
                    .
                  </li>
                </ol>
              </div>

              <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-6 space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-dark)]">
                  <ShieldCheck className="w-4 h-4 text-[var(--brand-accent)]" aria-hidden="true" />
                  <span>Finale Registration Fee Schedule</span>
                </div>
                <ul className="space-y-2 text-xs text-[var(--text-dark-muted)] leading-relaxed">
                  <li>Ideation Pitch Shortlist: Rs. 1,000 + GST</li>
                  <li>Start-up Pitching &amp; Expo Shortlist: Rs. 2,000 + GST</li>
                  <li>Industry Stalls &amp; Innovations: Rs. 5,000 + GST</li>
                </ul>
                <p className="text-xs text-[var(--text-dark-muted)]">
                  Finale fee is collected only after official shortlisting. External shortlisted finalists are eligible for travel reimbursement (3AC / Bus) and campus hostel support.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 min-w-0">
              {authLoading || regLoading ? (
                <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-8 text-sm text-[var(--text-dark-muted)]">
                  Checking account session and registration status...
                </div>
              ) : !user ? (
                <AuthPanel
                  title="Step 1: Team Account Sign-Up or Sign-In"
                  subtitle="Create a team lead account to unlock the registration form and pitch deck upload portal."
                  defaultMode="signup"
                  redirectPath="/register"
                />
              ) : activeReg ? (
                <div className="rounded-lg border border-[var(--brand-accent-border)] bg-[var(--bg-card)] p-6 sm:p-8 space-y-5">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-[var(--brand-accent)] font-semibold mb-2">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>REGISTRATION RECORD ACTIVE</span>
                      </div>
                      <h2 className="text-2xl font-bold text-[var(--text-dark)]">
                        {activeReg.team_name} ({activeReg.team_code})
                      </h2>
                      <p className="text-sm text-[var(--text-dark-muted)] mt-1">
                        {activeReg.venture_title} ({CATEGORY_LABELS[activeReg.category]})
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={signOut}
                      className="text-xs font-semibold text-[var(--text-dark-muted)] hover:text-[var(--brand-accent)] underline"
                    >
                      Sign Out ({user.email})
                    </button>
                  </div>

                  <p className="text-sm text-[var(--text-dark-muted)] leading-relaxed">
                    Your registration is saved in the V-LaunchPad 2027 database. Upload or replace your pitch deck, monitor faculty verification, and view shortlisting status from your dedicated Team Portal.
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <Link
                      to="/portal"
                      className="inline-flex items-center gap-2 rounded-md bg-[var(--brand-accent)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--brand-accent-dark)] transition-colors"
                    >
                      <span>Open Team Portal &amp; Upload PPT</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-card)] p-6 sm:p-8 space-y-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-light)] pb-4">
                    <div>
                      <h2 className="text-xl font-bold text-[var(--text-dark)]">
                        Step 2: Team &amp; Venture Registration Form
                      </h2>
                      <p className="text-xs text-[var(--text-dark-muted)] mt-1">
                        Signed in as {user.email}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={signOut}
                      className="text-xs font-semibold text-[var(--text-dark-muted)] hover:text-[var(--brand-accent)] underline"
                    >
                      Switch Account
                    </button>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-md border border-[var(--brand-accent-border)] bg-[var(--brand-accent-soft)] px-4 py-3 text-sm text-[var(--brand-accent)]"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="reg-category" className="block text-sm font-semibold mb-1.5">
                        Participation Category
                      </label>
                      <select
                        id="reg-category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value as ParticipationCategory)}
                        className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-2.5 text-sm"
                      >
                        <option value="ideation">Ideation Pitch (Up to 5 members)</option>
                        <option value="startup_pitching">Start-up Pitching &amp; Expo (TRL 4+ / MVP)</option>
                        <option value="industry_stall">Industry Stalls &amp; Innovations</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="reg-track" className="block text-sm font-semibold mb-1.5">
                        Thematic Track
                      </label>
                      <select
                        id="reg-track"
                        value={trackCode}
                        onChange={(e) => setTrackCode(e.target.value as TrackCode)}
                        className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-2.5 text-sm"
                      >
                        {COMPETITION_TRACKS.map((track) => (
                          <option key={track.code} value={track.code}>
                            {track.code}: {track.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="reg-team-name" className="block text-sm font-semibold mb-1.5">
                        Team Name *
                      </label>
                      <input
                        id="reg-team-name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={120}
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                        placeholder="e.g. TerraPulse Labs"
                        className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3.5 py-2.5 text-sm"
                      />
                    </div>

                    <div>
                      <label htmlFor="reg-venture-title" className="block text-sm font-semibold mb-1.5">
                        Venture / Project Title *
                      </label>
                      <input
                        id="reg-venture-title"
                        type="text"
                        required
                        minLength={3}
                        maxLength={160}
                        value={ventureTitle}
                        onChange={(e) => setVentureTitle(e.target.value)}
                        placeholder="e.g. Solar-Assisted Soil Moisture Telemetry"
                        className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-6">
                      <label className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-dark)] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isInternalVitap}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setIsInternalVitap(checked);
                            if (checked && !institution.trim()) {
                              setInstitution('VIT-AP University, Amaravati');
                            }
                            if (checked && !city.trim()) {
                              setCity('Amaravati');
                            }
                          }}
                          className="rounded border-[var(--border-light-strong)]"
                        />
                        <span>Internal VIT-AP University Team</span>
                      </label>

                      {!isInternalVitap && (
                        <>
                          <label className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-dark)] cursor-pointer">
                            <input
                              type="checkbox"
                              checked={needsTravel}
                              onChange={(e) => setNeedsTravel(e.target.checked)}
                              className="rounded border-[var(--border-light-strong)]"
                            />
                            <span>Request Travel Reimbursement (If Finale Shortlisted)</span>
                          </label>
                          <label className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-dark)] cursor-pointer">
                            <input
                              type="checkbox"
                              checked={needsHostel}
                              onChange={(e) => setNeedsHostel(e.target.checked)}
                              className="rounded border-[var(--border-light-strong)]"
                            />
                            <span>Request Campus Hostel (If Finale Shortlisted)</span>
                          </label>
                        </>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label htmlFor="reg-institution" className="block text-sm font-semibold mb-1.5">
                          Institution / Startup Entity *
                        </label>
                        <input
                          id="reg-institution"
                          type="text"
                          required
                          minLength={2}
                          maxLength={160}
                          value={institution}
                          onChange={(e) => setInstitution(e.target.value)}
                          placeholder="University or Registered Startup"
                          className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3.5 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label htmlFor="reg-city" className="block text-sm font-semibold mb-1.5">
                          City *
                        </label>
                        <input
                          id="reg-city"
                          type="text"
                          required
                          minLength={2}
                          maxLength={80}
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Amaravati"
                          className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3.5 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label htmlFor="reg-state" className="block text-sm font-semibold mb-1.5">
                          State *
                        </label>
                        <input
                          id="reg-state"
                          type="text"
                          required
                          minLength={2}
                          maxLength={80}
                          value={stateName}
                          onChange={(e) => setStateName(e.target.value)}
                          placeholder="Andhra Pradesh"
                          className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3.5 py-2.5 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label htmlFor="reg-problem" className="block text-sm font-semibold mb-1.5">
                        Problem Statement * (20 to 2,000 characters)
                      </label>
                      <textarea
                        id="reg-problem"
                        required
                        minLength={20}
                        maxLength={2000}
                        rows={3}
                        value={problemStatement}
                        onChange={(e) => setProblemStatement(e.target.value)}
                        placeholder="Describe the real-world pain point, target segment, and measurable gap."
                        className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3.5 py-2.5 text-sm"
                      />
                    </div>

                    <div>
                      <label htmlFor="reg-solution" className="block text-sm font-semibold mb-1.5">
                        Proposed Solution &amp; Traction * (20 to 2,000 characters)
                      </label>
                      <textarea
                        id="reg-solution"
                        required
                        minLength={20}
                        maxLength={2000}
                        rows={3}
                        value={solutionSummary}
                        onChange={(e) => setSolutionSummary(e.target.value)}
                        placeholder="Summarize your technology/business model, current prototype readiness, and early validation."
                        className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <div className="border-t border-[var(--border-light)] pt-5 space-y-4">
                    <h3 className="text-base font-bold text-[var(--text-dark)]">
                      Team Lead Details (Member 1 of up to 5)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="lead-name" className="block text-sm font-semibold mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id="lead-name"
                          type="text"
                          required
                          minLength={2}
                          maxLength={120}
                          value={leadName}
                          onChange={(e) => setLeadName(e.target.value)}
                          className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3.5 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label htmlFor="lead-email" className="block text-sm font-semibold mb-1.5">
                          Contact Email *
                        </label>
                        <input
                          id="lead-email"
                          type="email"
                          required
                          value={leadEmail}
                          onChange={(e) => setLeadEmail(e.target.value)}
                          className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3.5 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label htmlFor="lead-phone" className="block text-sm font-semibold mb-1.5">
                          WhatsApp / Mobile Number *
                        </label>
                        <input
                          id="lead-phone"
                          type="tel"
                          required
                          minLength={7}
                          maxLength={24}
                          value={leadPhone}
                          onChange={(e) => setLeadPhone(e.target.value)}
                          placeholder="+91 9876543210"
                          className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3.5 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label htmlFor="lead-degree" className="block text-sm font-semibold mb-1.5">
                          Program &amp; Year / Designation
                        </label>
                        <input
                          id="lead-degree"
                          type="text"
                          value={leadDegreeYear}
                          onChange={(e) => setLeadDegreeYear(e.target.value)}
                          placeholder="e.g. B.Tech CSE, 3rd Year"
                          className="w-full rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3.5 py-2.5 text-sm"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-sm font-semibold text-[var(--text-dark)]">
                        Additional Team Members ({members.length} / 4 added)
                      </span>
                      <button
                        type="button"
                        disabled={members.length >= 4}
                        onClick={addMember}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-1.5 text-xs font-semibold text-[var(--text-dark)] hover:border-[var(--brand-accent)] disabled:opacity-50"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Add Member</span>
                      </button>
                    </div>

                    {members.map((member, index) => (
                      <div
                        key={index}
                        className="rounded-md border border-[var(--border-light)] bg-[var(--bg-paper)] p-4 space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono-tech font-semibold text-[var(--text-dark-muted)]">
                            MEMBER {index + 2}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeMember(index)}
                            className="inline-flex items-center gap-1 text-xs text-[var(--brand-accent)] hover:underline"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            required
                            placeholder="Full Name *"
                            value={member.name}
                            onChange={(e) => updateMember(index, 'name', e.target.value)}
                            className="rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-2 text-sm"
                          />
                          <input
                            type="email"
                            placeholder="Email"
                            value={member.email}
                            onChange={(e) => updateMember(index, 'email', e.target.value)}
                            className="rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-2 text-sm"
                          />
                          <input
                            type="tel"
                            placeholder="Phone"
                            value={member.phone}
                            onChange={(e) => updateMember(index, 'phone', e.target.value)}
                            className="rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-2 text-sm"
                          />
                          <input
                            type="text"
                            placeholder="Role & Program (e.g. Tech Lead, BBA)"
                            value={member.degreeYear}
                            onChange={(e) => updateMember(index, 'degreeYear', e.target.value)}
                            className="rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-white)] px-3 py-2 text-sm"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-[var(--border-light)] pt-5 space-y-3">
                    <label htmlFor="initial-deck" className="block text-sm font-semibold text-[var(--text-dark)]">
                      Optional: Upload Round 1 Pitch Deck Now (.pdf, .ppt, or .pptx up to 25 MB)
                    </label>
                    <div className="flex flex-wrap items-center gap-3">
                      <label
                        htmlFor="initial-deck"
                        className="inline-flex items-center gap-2 rounded-md border border-[var(--border-light-strong)] bg-[var(--bg-paper)] px-4 py-2.5 text-sm font-medium text-[var(--text-dark)] cursor-pointer hover:border-[var(--brand-accent)]"
                      >
                        <FileUp className="w-4 h-4 text-[var(--brand-accent)]" aria-hidden="true" />
                        <span>{deckFile ? deckFile.name : 'Choose Pitch Deck File'}</span>
                      </label>
                      <input
                        id="initial-deck"
                        type="file"
                        accept=".pdf,.ppt,.pptx,application/pdf,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation"
                        onChange={(e) => setDeckFile(e.target.files?.[0] ?? null)}
                        className="sr-only"
                      />
                      {deckFile && (
                        <button
                          type="button"
                          onClick={() => setDeckFile(null)}
                          className="text-xs text-[var(--text-dark-muted)] underline"
                        >
                          Clear file
                        </button>
                      )}
                    </div>
                    <p className="text-xs text-[var(--text-dark-muted)]">
                      You can also upload or replace your pitch deck later inside the Team Portal.
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-md bg-[var(--brand-accent)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--brand-accent-dark)] transition-colors disabled:opacity-60"
                    >
                      <span>{submitting ? 'Submitting Registration...' : 'Submit Official Registration'}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad surface-paper">
        <div className="container-editorial space-y-6">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-dark)]">
              Verification &amp; Selection Criteria
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-dark-muted)] mt-2">
              All uploaded decks and team profiles are screened uniformly on our portal prior to shortlist announcements.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-white)] p-6">
              <div className="font-mono-tech text-xs text-[var(--brand-accent)] font-semibold mb-2">
                STAGE 01
              </div>
              <h3 className="text-lg font-bold text-[var(--text-dark)] mb-2">
                Profile &amp; Deck Verification
              </h3>
              <p className="text-sm text-[var(--text-dark-muted)] leading-relaxed">
                Team eligibility, student/startup credentials, and uploaded PPT/PDF structure are verified right inside the Admin Verification Desk.
              </p>
            </div>
            <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-white)] p-6">
              <div className="font-mono-tech text-xs text-[var(--brand-accent)] font-semibold mb-2">
                STAGE 02
              </div>
              <h3 className="text-lg font-bold text-[var(--text-dark)] mb-2">
                Round 1 Online Screening
              </h3>
              <p className="text-sm text-[var(--text-dark-muted)] leading-relaxed">
                Wadhwani-trained VIT-AP faculty evaluate submitted decks to shortlist Top 80 ventures for Round 2 mentorship and pitching.
              </p>
            </div>
            <div className="rounded-lg border border-[var(--border-light)] bg-[var(--bg-white)] p-6">
              <div className="font-mono-tech text-xs text-[var(--brand-accent)] font-semibold mb-2">
                STAGE 03
              </div>
              <h3 className="text-lg font-bold text-[var(--text-dark)] mb-2">
                Grand Finale at VIT-AP
              </h3>
              <p className="text-sm text-[var(--text-dark-muted)] leading-relaxed">
                Top 40 Ideation (8 per theme) and 20 Start-up Pitching teams unlock Finale fee confirmation and pitch live at Amaravati.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
