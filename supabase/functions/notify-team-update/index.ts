// Supabase Edge Function (Deno): emails a team when its registration status changes.
//
// Called by the `notify_team_update` trigger on public.registrations (see
// supabase/migrations/*_notify_team_update.sql) with { type, record, old_record }.
// Sends through Resend. Setup and secrets: supabase/README-emails.md.
//
// Secrets (set with `supabase secrets set`, never in the repo):
//   RESEND_API_KEY      Resend API key.
//   WEBHOOK_SECRET      Shared secret the trigger sends in `x-webhook-secret`.
//   NOTIFY_OVERRIDE_TO  Optional. When set, every mail goes to this address
//                       instead of the team lead (testing mode).
//   RESEND_FROM         Optional. Defaults to Resend's test sender.
//   PORTAL_URL          Optional. Link shown in the mail.

type VerificationStatus = 'pending_verification' | 'verified' | 'changes_requested' | 'rejected';
type ShortlistStage = 'registered' | 'round1_top80' | 'finale_selected' | 'not_selected';
type FinaleFeeStatus = 'not_applicable' | 'pending' | 'submitted' | 'verified';

interface Registration {
  id: number;
  team_code: string;
  team_name: string;
  venture_title: string;
  lead_name: string;
  lead_email: string;
  verification_status: VerificationStatus;
  shortlist_stage: ShortlistStage;
  finale_fee_status: FinaleFeeStatus;
  pitch_deck_verified: boolean;
  reviewer_notes: string | null;
  updated_at: string;
}

interface WebhookPayload {
  type: 'INSERT' | 'UPDATE' | 'DELETE';
  table: string;
  record: Registration | null;
  old_record: Registration | null;
}

// Same wording as src/services/launchpadDb.ts (Deno can't import from src/).
const VERIFICATION_LABELS: Record<VerificationStatus, string> = {
  pending_verification: 'Pending Verification',
  verified: 'Verified Eligible',
  changes_requested: 'Changes Requested',
  rejected: 'Not Eligible / Rejected',
};

const SHORTLIST_LABELS: Record<ShortlistStage, string> = {
  registered: 'Initial Screening Pool',
  round1_top80: 'Round 1 Shortlisted (Top 80)',
  finale_selected: 'Grand Finale Shortlist',
  not_selected: 'Not Advanced',
};

const FINALE_FEE_LABELS: Record<FinaleFeeStatus, string> = {
  not_applicable: 'Zero Upfront Submission Fee',
  pending: 'Finale Fee Due (Submit UTR / Reference)',
  submitted: 'Payment Reference Under Review',
  verified: 'Finale Fee Verified',
};

const PORTAL_URL = Deno.env.get('PORTAL_URL') ?? 'https://knowyourproducts.in/portal';
const FROM = Deno.env.get('RESEND_FROM') ?? 'V-LaunchPad 2027 <onboarding@resend.dev>';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

interface Mail {
  subject: string;
  lines: string[]; // plain sentences; escaped when rendered
}

/** Decide what to say. Returns null when nothing a team should hear about changed. */
function buildMail(payload: WebhookPayload): Mail | null {
  const rec = payload.record;
  if (!rec) return null;
  const team = `${rec.team_name} (${rec.team_code})`;

  if (payload.type === 'INSERT') {
    return {
      subject: `Registration received: ${rec.team_code}`,
      lines: [
        `Your team ${team} is registered for V-LaunchPad 2027.`,
        `Current stage: ${SHORTLIST_LABELS[rec.shortlist_stage]}.`,
        'We will email you when your verification or shortlist status changes.',
      ],
    };
  }

  const old = payload.old_record;
  if (payload.type !== 'UPDATE' || !old) return null;

  const lines: string[] = [];
  let subject: string | null = null;

  if (rec.shortlist_stage !== old.shortlist_stage) {
    switch (rec.shortlist_stage) {
      case 'round1_top80':
        subject = `Shortlisted for Round 1: ${rec.team_code}`;
        lines.push(`Congratulations! ${team} has been shortlisted in the Round 1 Top 80.`);
        break;
      case 'finale_selected':
        subject = `Selected for the Grand Finale: ${rec.team_code}`;
        lines.push(`Congratulations! ${team} has been selected for the V-LaunchPad 2027 Grand Finale.`);
        break;
      case 'not_selected':
        subject = `Shortlist update: ${rec.team_code}`;
        lines.push(`Thank you for taking part. ${team} has not advanced to the next stage this time.`);
        break;
      default:
        lines.push(`Your stage is now: ${SHORTLIST_LABELS[rec.shortlist_stage]}.`);
    }
  }

  if (rec.verification_status !== old.verification_status) {
    subject ??= `Verification update: ${rec.team_code}`;
    lines.push(`Verification status: ${VERIFICATION_LABELS[rec.verification_status]}.`);
    if (rec.verification_status === 'changes_requested') {
      lines.push('Please sign in to the portal and update your registration.');
    }
  }

  if (rec.finale_fee_status !== old.finale_fee_status) {
    subject ??= `Finale fee update: ${rec.team_code}`;
    lines.push(`Finale fee: ${FINALE_FEE_LABELS[rec.finale_fee_status]}.`);
    if (rec.finale_fee_status === 'pending') {
      lines.push('Please pay the finale fee and submit the UTR / transaction reference in the portal.');
    }
  }

  if (rec.pitch_deck_verified && !old.pitch_deck_verified) {
    subject ??= `Pitch deck verified: ${rec.team_code}`;
    lines.push('Your pitch deck has been verified by the review desk.');
  }

  if (!subject) return null; // profile edits, deck uploads, reviewer metadata: no mail

  const note = rec.reviewer_notes?.trim();
  if (note && note !== old.reviewer_notes?.trim()) {
    lines.push(`Note from the review desk: ${note}`);
  }

  return { subject, lines };
}

function renderHtml(rec: Registration, mail: Mail, intendedTo: string | null): string {
  const body = mail.lines.map((l) => `<p style="margin:0 0 12px">${escapeHtml(l)}</p>`).join('');
  const banner = intendedTo
    ? `<p style="margin:0 0 16px;padding:8px 12px;background:#fff4d6;font-size:13px">Test mode: this mail would have gone to <strong>${escapeHtml(intendedTo)}</strong>.</p>`
    : '';
  return `<!doctype html><html><body style="margin:0;padding:24px;background:#f6f5f2;font-family:Arial,Helvetica,sans-serif;color:#1a1a1a">
<div style="max-width:560px;margin:0 auto;background:#fff;padding:28px;border:1px solid #e4e1da">
${banner}
<p style="margin:0 0 16px;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:#8a1c24">V-LaunchPad 2027</p>
<p style="margin:0 0 12px">Hi ${escapeHtml(rec.lead_name)},</p>
${body}
<p style="margin:20px 0 0"><a href="${escapeHtml(PORTAL_URL)}" style="color:#8a1c24">Open your team portal</a></p>
<p style="margin:24px 0 0;font-size:12px;color:#6b6b6b">IIEC, VIT-AP University. You are receiving this because your team registered for V-LaunchPad 2027.</p>
</div></body></html>`;
}

function renderText(rec: Registration, mail: Mail, intendedTo: string | null): string {
  return [
    intendedTo ? `[Test mode: would have gone to ${intendedTo}]\n` : '',
    `Hi ${rec.lead_name},`,
    '',
    ...mail.lines,
    '',
    `Team portal: ${PORTAL_URL}`,
    '',
    'IIEC, VIT-AP University',
  ].join('\n');
}

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return json(405, { error: 'method not allowed' });

  const secret = Deno.env.get('WEBHOOK_SECRET');
  if (!secret || req.headers.get('x-webhook-secret') !== secret) {
    return json(401, { error: 'unauthorized' });
  }

  let payload: WebhookPayload;
  try {
    payload = await req.json();
  } catch {
    return json(400, { error: 'invalid json' });
  }
  if (payload.table && payload.table !== 'registrations') return json(200, { skipped: 'table' });

  const mail = buildMail(payload);
  if (!mail || !payload.record) return json(200, { skipped: 'no relevant change' });

  const apiKey = Deno.env.get('RESEND_API_KEY');
  if (!apiKey) return json(500, { error: 'RESEND_API_KEY not set' });

  const rec = payload.record;
  const override = Deno.env.get('NOTIFY_OVERRIDE_TO')?.trim() || null;
  const to = override ?? rec.lead_email;
  const intendedTo = override ? rec.lead_email : null;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      // One mail per row write, even if the same call is retried.
      'Idempotency-Key': `reg-${rec.id}-${payload.type}-${rec.updated_at}-${rec.shortlist_stage}-${rec.verification_status}-${rec.finale_fee_status}-${rec.pitch_deck_verified}`,
    },
    body: JSON.stringify({
      from: FROM,
      to: [to],
      subject: override ? `[TEST] ${mail.subject}` : mail.subject,
      html: renderHtml(rec, mail, intendedTo),
      text: renderText(rec, mail, intendedTo),
    }),
  });

  const result = await res.json().catch(() => ({}));
  if (!res.ok) {
    console.error('Resend error', res.status, result);
    return json(502, { error: 'resend failed', status: res.status });
  }
  return json(200, { sent: true, id: (result as { id?: string }).id });
});
