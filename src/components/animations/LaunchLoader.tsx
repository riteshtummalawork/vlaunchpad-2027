import { useEffect, useState } from 'react';

const SHOW_AFTER_MS = 400;
const SESSION_KEY = 'vlp27_loader_seen';

/**
 * DESIGN.md §5.12: a plain wordmark that appears only when the page is not ready
 * (webfonts still loading) after 400ms, once per session. It never delays a ready page.
 */
export function LaunchLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || window.sessionStorage.getItem(SESSION_KEY)) return;
    window.sessionStorage.setItem(SESSION_KEY, '1');

    let ready = false;
    const timer = window.setTimeout(() => {
      if (!ready) setVisible(true);
    }, SHOW_AFTER_MS);

    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    (fonts ? fonts.ready : Promise.resolve()).then(() => {
      ready = true;
      window.clearTimeout(timer);
      setVisible(false);
    });

    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      id="launch-intro-overlay"
      aria-hidden="true"
      className="fixed inset-0 z-[120] pointer-events-none flex items-center justify-center bg-[var(--paper)]"
    >
      <div className="border-y-2 border-[var(--ink)] py-4 px-2">
        <p className="font-display text-3xl sm:text-5xl text-[var(--ink)] leading-none">V-LaunchPad 2027</p>
        <p className="mt-3 text-sm text-[var(--muted)]">VIT-AP University, 6th edition</p>
      </div>
    </div>
  );
}
