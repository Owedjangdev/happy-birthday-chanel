import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  // Aide au diagnostic si le `.env` n'est pas renseigné (voir .env.example).
  console.warn(
    '[supabase] Variables VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY manquantes. ' +
      'Copiez .env.example en .env et renseignez-les.'
  )
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
