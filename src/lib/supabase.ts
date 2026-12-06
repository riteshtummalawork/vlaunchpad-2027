import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

// Public Supabase URL and publishable key are safe to ship in client bundles (RLS enforces access).
export const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL?.trim() || 'https://avpornwqeiqufiyaynhe.supabase.co';

export const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() ||
  'sb_publishable_rtcQWpHaQOS9jg2bDVZ8XQ_ZIRd3cC0';

export const PITCH_DECK_BUCKET = 'pitch-decks';
export const MAX_PITCH_DECK_BYTES = 25 * 1024 * 1024; // 25 MB

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
