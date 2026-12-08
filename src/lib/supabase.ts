import { createClient } from '@supabase/supabase-js';

const envUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const envAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(envUrl && envAnonKey);

if (!isSupabaseConfigured) {
  console.warn(
    '[supabase] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY are not set. ' +
      'The site will load, but form submissions, login and admin features will not work. ' +
      'Create a .env file with these values to enable them.'
  );
}

// Fall back to a placeholder so createClient does not throw and crash the whole app.
export const supabase = createClient(
  envUrl || 'http://localhost:54321',
  envAnonKey || 'public-anon-key-placeholder'
);
