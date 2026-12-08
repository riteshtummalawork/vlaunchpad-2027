# Agent rules for V-LaunchPad 2027

1. **`DESIGN.md` is the gospel.** Read it before any UI change. If code disagrees with it, the code is wrong. Don't change `DESIGN.md` without the owner's OK.
2. **Read `AGENT_LOG.md` before starting.** It is a local-only file shared by the AIs working in parallel. Claim files on the lock board, edit only your track's files, prepend a log entry after every change, then release your locks. Never commit `AGENT_LOG.md`.
3. Event content lives in `src/data/*`. Don't hard-code copy in components or invent facts.
4. Don't change Supabase/backend logic during design work (`src/lib/supabase.ts`, `src/services/launchpadDb.ts`, `src/contexts/AuthContext.tsx`, handlers in the Register, Portal and Admin pages).
5. Before logging a change, run `npm run lint`, `npm run build` and `npm run test:qa`, and check 1440px and 390px.
6. Never push, open a PR or commit secrets without the owner's OK.
