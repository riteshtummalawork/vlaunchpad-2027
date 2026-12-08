import type { User } from '@supabase/supabase-js';
import {
  MAX_PITCH_DECK_BYTES,
  PITCH_DECK_BUCKET,
  supabase,
} from '../lib/supabase';
import type {
  AuditLogRow,
  FinaleFeeStatus,
  ParticipationCategory,
  PortalMetricsRow,
  RegistrationInsert,
  RegistrationRow,
  ReviewerProfileRow,
  ShortlistStage,
  TeamMemberInput,
  TrackCode,
  VerificationStatus,
} from '../lib/database.types';

export const ALLOWED_DECK_EXTENSIONS = ['.pdf', '.ppt', '.pptx'];
export const ALLOWED_DECK_MIME_TYPES = [
  'application/pdf',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
];

export const TRACK_LABELS: Record<TrackCode, string> = {
  'TRK-01': 'Sustainable & Social Impact',
  'TRK-02': 'HealthTech & Bio-Innovation',
  'TRK-03': 'AgriTech & Food Security',
  'TRK-04': 'Industry 4.0 and Deep Tech',
  'TRK-05': 'Consumer Tech, Media & Services Economy',
  OTHER: 'Other',
};

export const CATEGORY_LABELS: Record<ParticipationCategory, string> = {
  ideation: 'Ideation Pitch (Finale Fee: Rs. 1,000 + GST)',
  startup_pitching: 'Start-up Pitching & Expo (Finale Fee: Rs. 2,000 + GST)',
  industry_stall: 'Industry Stalls & Innovations (Expo Fee: Rs. 5,000 + GST)',
};

export const VERIFICATION_LABELS: Record<VerificationStatus, string> = {
  pending_verification: 'Pending Verification',
  verified: 'Verified Eligible',
  changes_requested: 'Changes Requested',
  rejected: 'Not Eligible / Rejected',
};

export const SHORTLIST_LABELS: Record<ShortlistStage, string> = {
  registered: 'Initial Screening Pool',
  round1_top80: 'Round 1 Shortlisted (Top 80)',
  finale_selected: 'Grand Finale Shortlist',
  not_selected: 'Not Advanced',
};

export const FINALE_FEE_LABELS: Record<FinaleFeeStatus, string> = {
  not_applicable: 'Zero Upfront Submission Fee',
  pending: 'Finale Fee Due (Submit UTR / Reference)',
  submitted: 'Payment Reference Under Review',
  verified: 'Finale Fee Verified',
};

export function sanitizeDeckFilename(filename: string): string {
  const parts = filename.trim().split('.');
  const ext = parts.length > 1 ? '.' + parts.pop()!.toLowerCase() : '.pdf';
  const base = parts
    .join('-')
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60);
  return `${base || 'pitch-deck'}${ext}`;
}

export function validateDeckFile(file: File): string | null {
  const lower = file.name.toLowerCase();
  const hasValidExt = ALLOWED_DECK_EXTENSIONS.some((ext) => lower.endsWith(ext));
  const hasValidMime = !file.type || ALLOWED_DECK_MIME_TYPES.includes(file.type);
  if (!hasValidExt) {
    return 'Only .pdf, .ppt, or .pptx files are accepted.';
  }
  if (!hasValidMime) {
    return 'Unsupported MIME type. Please upload a valid PDF or PowerPoint deck.';
  }
  if (file.size <= 0) {
    return 'The selected file appears empty.';
  }
  if (file.size > MAX_PITCH_DECK_BYTES) {
    return 'Pitch deck must be 25 MB or smaller.';
  }
  return null;
}

export async function fetchPortalMetrics(): Promise<PortalMetricsRow | null> {
  const { data, error } = await supabase
    .from('portal_metrics')
    .select('*')
    .eq('id', 1)
    .maybeSingle();
  if (error) {
    return null;
  }
  return data;
}

export async function getMyRegistration(userId: string): Promise<RegistrationRow | null> {
  const { data, error } = await supabase
    .from('registrations')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) {
    throw new Error(error.message);
  }
  return data;
}

export async function createRegistration(
  user: User,
  payload: Omit<RegistrationInsert, 'user_id' | 'team_code'>
): Promise<RegistrationRow> {
  const { data, error } = await supabase
    .from('registrations')
    .insert({
      ...payload,
      user_id: user.id,
    })
    .select('*')
    .single();

  if (error) {
    if (error.code === '23505') {
      throw new Error('A team registration already exists for this account. Manage it in Team Portal.');
    }
    throw new Error(error.message);
  }

  await appendAuditLog(
    data.id,
    user.id,
    payload.lead_name,
    'registered',
    `Submitted ${data.team_code} under ${TRACK_LABELS[data.track_code]} (${CATEGORY_LABELS[data.category]}).`
  );

  return data;
}

export async function updateMyRegistration(
  user: User,
  registrationId: number,
  updates: {
    team_name: string;
    institution: string;
    is_internal_vitap: boolean;
    city: string;
    state: string;
    track_code: TrackCode;
    category: ParticipationCategory;
    venture_title: string;
    problem_statement: string;
    solution_summary: string;
    needs_travel_reimbursement: boolean;
    needs_hostel: boolean;
    lead_name: string;
    lead_phone: string;
    lead_degree_year: string;
    members: TeamMemberInput[];
  }
): Promise<RegistrationRow> {
  const { data, error } = await supabase
    .from('registrations')
    .update(updates)
    .eq('id', registrationId)
    .eq('user_id', user.id)
    .select('*')
    .single();

  if (error) {
    throw new Error(error.message);
  }

  await appendAuditLog(
    registrationId,
    user.id,
    updates.lead_name,
    'profile_updated',
    'Updated venture profile, team roster, or logistics preferences.'
  );

  return data;
}

export async function uploadTeamPitchDeck(
  user: User,
  registration: RegistrationRow,
  file: File
): Promise<RegistrationRow> {
  const validationError = validateDeckFile(file);
  if (validationError) {
    throw new Error(validationError);
  }

  const safeName = sanitizeDeckFilename(file.name);
  const storagePath = `${user.id}/${registration.id}/${Date.now()}-${safeName}`;

  const { error: uploadError } = await supabase.storage
    .from(PITCH_DECK_BUCKET)
    .upload(storagePath, file, {
      upsert: false,
      contentType: file.type || undefined,
    });

  if (uploadError) {
    throw new Error(`Storage upload failed: ${uploadError.message}`);
  }

  if (registration.pitch_deck_path && registration.pitch_deck_path !== storagePath) {
    await supabase.storage.from(PITCH_DECK_BUCKET).remove([registration.pitch_deck_path]);
  }

  const uploadedAt = new Date().toISOString();
  const { data, error: dbError } = await supabase
    .from('registrations')
    .update({
      pitch_deck_path: storagePath,
      pitch_deck_name: file.name,
      pitch_deck_size_bytes: file.size,
      pitch_deck_uploaded_at: uploadedAt,
    })
    .eq('id', registration.id)
    .eq('user_id', user.id)
    .select('*')
    .single();

  if (dbError) {
    throw new Error(`Uploaded file but failed to update database record: ${dbError.message}`);
  }

  await appendAuditLog(
    registration.id,
    user.id,
    registration.lead_name,
    'ppt_uploaded',
    `Uploaded pitch deck "${file.name}" (${(file.size / (1024 * 1024)).toFixed(2)} MB).`
  );

  return data;
}

export async function submitFinalePaymentReference(
  user: User,
  registration: RegistrationRow,
  paymentRef: string
): Promise<RegistrationRow> {
  const trimmed = paymentRef.trim();
  if (trimmed.length < 4) {
    throw new Error('Please enter a valid UTR / transaction reference (at least 4 characters).');
  }

  const { data, error } = await supabase
    .from('registrations')
    .update({
      finale_payment_ref: trimmed,
      finale_fee_status: 'submitted',
    })
    .eq('id', registration.id)
    .eq('user_id', user.id)
    .select('*')
    .single();

  if (error) {
    throw new Error(error.message);
  }

  await appendAuditLog(
    registration.id,
    user.id,
    registration.lead_name,
    'payment_submitted',
    `Submitted Finale payment reference "${trimmed}".`
  );

  return data;
}

export async function getPitchDeckSignedUrl(path: string): Promise<string> {
  const { data, error } = await supabase.storage
    .from(PITCH_DECK_BUCKET)
    .createSignedUrl(path, 300);

  if (error || !data?.signedUrl) {
    throw new Error(error?.message || 'Unable to generate temporary download link.');
  }
  return data.signedUrl;
}

export async function getAuditLogs(registrationId: number): Promise<AuditLogRow[]> {
  const { data, error } = await supabase
    .from('audit_logs')
    .select('*')
    .eq('registration_id', registrationId)
    .order('created_at', { ascending: false })
    .limit(40);

  if (error) {
    throw new Error(error.message);
  }
  return data ?? [];
}

export async function appendAuditLog(
  registrationId: number,
  actorUserId: string,
  actorLabel: string,
  action: string,
  details: string
): Promise<void> {
  await supabase.from('audit_logs').insert({
    registration_id: registrationId,
    actor_user_id: actorUserId,
    actor_label: actorLabel,
    action,
    details,
  });
}

export async function getMyReviewerProfile(userId: string): Promise<ReviewerProfileRow | null> {
  const { data, error } = await supabase
    .from('reviewer_profiles')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    return null;
  }
  return data;
}

export async function listAllRegistrationsForAdmin(): Promise<RegistrationRow[]> {
  const { data, error } = await supabase
    .from('registrations')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }
  return data ?? [];
}

export async function reviewRegistrationAsAdmin(
  reviewer: ReviewerProfileRow,
  registrationId: number,
  patch: {
    verification_status: VerificationStatus;
    pitch_deck_verified: boolean;
    shortlist_stage: ShortlistStage;
    finale_fee_status: FinaleFeeStatus;
    reviewer_notes: string;
  }
): Promise<RegistrationRow> {
  const nextFeeStatus: FinaleFeeStatus =
    patch.shortlist_stage === 'finale_selected' && patch.finale_fee_status === 'not_applicable'
      ? 'pending'
      : patch.finale_fee_status;

  const { data, error } = await supabase
    .from('registrations')
    .update({
      verification_status: patch.verification_status,
      pitch_deck_verified: patch.pitch_deck_verified,
      shortlist_stage: patch.shortlist_stage,
      finale_fee_status: nextFeeStatus,
      reviewer_notes: patch.reviewer_notes.trim() || null,
      reviewed_by: reviewer.user_id,
      reviewed_at: new Date().toISOString(),
    })
    .eq('id', registrationId)
    .select('*')
    .single();

  if (error) {
    throw new Error(error.message);
  }

  await appendAuditLog(
    registrationId,
    reviewer.user_id,
    reviewer.full_name || reviewer.email,
    'verification_updated',
    `Status: ${VERIFICATION_LABELS[patch.verification_status]}; Stage: ${SHORTLIST_LABELS[patch.shortlist_stage]}; PPT verified: ${patch.pitch_deck_verified ? 'Yes' : 'No'}; Fee: ${FINALE_FEE_LABELS[nextFeeStatus]}${patch.reviewer_notes.trim() ? ` | Note: ${patch.reviewer_notes.trim()}` : ''}`
  );

  return data;
}
