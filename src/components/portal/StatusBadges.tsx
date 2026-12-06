import type {
  FinaleFeeStatus,
  ShortlistStage,
  VerificationStatus,
} from '@/lib/database.types';
import {
  FINALE_FEE_LABELS,
  SHORTLIST_LABELS,
  VERIFICATION_LABELS,
} from '@/services/launchpadDb';

export function VerificationBadge({ status }: { status: VerificationStatus }) {
  const tone =
    status === 'verified'
      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
      : status === 'changes_requested'
        ? 'bg-amber-50 text-amber-800 border-amber-200'
        : status === 'rejected'
          ? 'bg-red-50 text-red-800 border-red-200'
          : 'bg-[var(--bg-stone)] text-[var(--text-dark)] border-[var(--border-light-strong)]';

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded border text-xs font-semibold ${tone}`}>
      {VERIFICATION_LABELS[status]}
    </span>
  );
}

export function ShortlistBadge({ stage }: { stage: ShortlistStage }) {
  const tone =
    stage === 'finale_selected'
      ? 'bg-[var(--brand-accent-soft)] text-[var(--brand-accent)] border-[var(--brand-accent-border)]'
      : stage === 'round1_top80'
        ? 'bg-blue-50 text-blue-800 border-blue-200'
        : stage === 'not_selected'
          ? 'bg-stone-100 text-stone-600 border-stone-200'
          : 'bg-[var(--bg-stone)] text-[var(--text-dark-muted)] border-[var(--border-light)]';

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded border text-xs font-semibold ${tone}`}>
      {SHORTLIST_LABELS[stage]}
    </span>
  );
}

export function FinaleFeeBadge({ status }: { status: FinaleFeeStatus }) {
  const tone =
    status === 'verified'
      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
      : status === 'submitted'
        ? 'bg-blue-50 text-blue-800 border-blue-200'
        : status === 'pending'
          ? 'bg-amber-50 text-amber-800 border-amber-200'
          : 'bg-[var(--bg-stone)] text-[var(--text-dark-muted)] border-[var(--border-light)]';

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded border text-xs font-semibold ${tone}`}>
      {FINALE_FEE_LABELS[status]}
    </span>
  );
}
