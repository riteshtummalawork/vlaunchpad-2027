/**
 * DEMO SIGN-IN ACCOUNTS: placeholders only (DESIGN.md §5.13).
 *
 * These credentials are hardcoded at the owner's request so sign-in can be built
 * before the real auth is connected. They ship in the client bundle, so anyone can
 * read them: never reuse a real password here, and replace this with the real
 * Supabase sign-in (already wired in src/components/portal/AuthPanel.tsx) before launch.
 */
export type DemoRole = 'participant' | 'organiser';

export interface DemoAccount {
  email: string;
  password: string;
  name: string;
  role: DemoRole;
  team: string | null;
}

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    email: 'team@vlaunchpad.demo',
    password: 'launchpad2027',
    name: 'Demo Team Lead',
    role: 'participant',
    team: 'Demo Team',
  },
  {
    email: 'organiser@vlaunchpad.demo',
    password: 'organiser2027',
    name: 'Demo Organiser',
    role: 'organiser',
    team: null,
  },
];

export const DEMO_SESSION_KEY = 'vlp-demo-session';
