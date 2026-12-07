import { useCallback, useEffect, useState } from 'react';

/** Demo pitch deck (DESIGN.md §5.14): only the file's name, size and time are kept, in this browser. */
export interface DemoDeck {
  name: string;
  size: number;
  uploadedAt: string;
}

const KEY = 'vlp-demo-deck';
const EVENT = 'vlp-demo-deck-change';

function read(): DemoDeck | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as DemoDeck) : null;
  } catch {
    return null;
  }
}

export function useDemoDeck() {
  const [deck, setDeck] = useState<DemoDeck | null>(read);

  useEffect(() => {
    const sync = () => setDeck(read());
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const save = useCallback((file: File) => {
    const next: DemoDeck = { name: file.name, size: file.size, uploadedAt: new Date().toISOString() };
    window.localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  }, []);

  const remove = useCallback(() => {
    window.localStorage.removeItem(KEY);
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { deck, save, remove };
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
