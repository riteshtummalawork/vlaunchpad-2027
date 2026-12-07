import { useRef, useState, type ChangeEvent } from 'react';
import { Navigate } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { usePageMeta } from '@/utils/seo';
import { AccountHeading } from '@/components/account/AccountLayout';
import { useDemoAuth } from '@/contexts/DemoAuthContext';
import { formatBytes, useDemoDeck } from '@/hooks/useDemoDeck';
import { validateDeckFile } from '@/services/launchpadDb';
import { DEMO_TEAM_ID, PITCH_DECK_DEADLINE } from '@/data/demoTeam';
import { useDemoRegistrations } from '@/hooks/useDemoRegistrations';

/** DESIGN.md §5.14: upload, replace or remove the team's pitch deck (demo keeps only the file details). */
export default function AccountDeckPage() {
  usePageMeta({ title: 'Pitch deck', description: 'Upload your team’s pitch deck.', path: '/dashboard/deck' });
  const { account } = useDemoAuth();
  const { deck, save, remove } = useDemoDeck();
  const checked = useDemoRegistrations().rows.find((r) => r.id === DEMO_TEAM_ID)?.pitch_deck_verified ?? false;
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  if (account?.role !== 'participant') return <Navigate to="/dashboard" replace />;

  const onFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    const problem = validateDeckFile(file);
    if (problem) {
      setError(problem);
      setStatus(null);
      return;
    }
    setError(null);
    save(file);
    setStatus(`Uploaded ${file.name}.`);
  };

  return (
    <>
      <AccountHeading
        title="Pitch deck"
        intro={`One deck per team: PDF, PPT or PPTX, up to 25 MB. You can replace it until ${PITCH_DECK_DEADLINE}.`}
      />

      <input
        ref={input}
        id="deck-file"
        type="file"
        accept=".pdf,.ppt,.pptx"
        onChange={onFile}
        className="sr-only"
        aria-describedby={error ? 'deck-error' : undefined}
      />

      {deck ? (
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 py-5 border-b border-[var(--rule)]">
          <span aria-hidden="true" className="grid place-items-center size-11 shrink-0 rounded-[var(--radius-md)] bg-[var(--stone)]">
            <FileText size={20} strokeWidth={1.75} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-semibold break-all">{deck.name}</p>
            <p className="text-sm text-[var(--muted)]">
              {formatBytes(deck.size)}, uploaded{' '}
              {new Date(deck.uploadedAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}. {checked ? 'Checked by the organising team.' : 'Waiting for review.'}
            </p>
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => input.current?.click()} className="btn btn-ghost">
              Replace
            </button>
            <button
              type="button"
              onClick={() => {
                remove();
                setStatus('Pitch deck removed.');
              }}
              className="btn btn-ghost"
            >
              Remove
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8 p-8 rounded-[var(--radius-md)] border border-dashed border-[var(--rule-strong)] flex flex-col items-start gap-4">
          <p className="text-[17px] font-semibold">No pitch deck yet</p>
          <p className="text-[15px] text-[var(--muted)] max-w-[55ch]">
            Choose the file from your computer. You’ll see its name here once it’s uploaded.
          </p>
          <button type="button" onClick={() => input.current?.click()} className="btn btn-primary">
            Choose file
          </button>
        </div>
      )}

      {error && (
        <p id="deck-error" role="alert" className="mt-4 text-[15px] text-[var(--accent)]">
          {error}
        </p>
      )}
      <p role="status" className="sr-only">{status}</p>

      <p className="mt-8 text-sm text-[var(--muted)] max-w-[60ch]">
        Demo mode: the file stays on your computer and only its name and size are saved in this browser.
      </p>
    </>
  );
}
