import { createBrowserClient } from '@supabase/ssr'

// Tarayıcı tarafında çalışan (Client Component'ler için) Supabase istemcisi
export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)