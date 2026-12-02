import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()

let supabase = null
let supabaseError = null

if (!supabaseUrl || !supabaseAnonKey) {
  supabaseError =
    'Missing Supabase credentials. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env and restart the dev server.'
} else {
  try {
    supabase = createClient(supabaseUrl, supabaseAnonKey)
  } catch (err) {
    supabaseError = `Invalid Supabase configuration: ${err.message}`
  }
}

export { supabase, supabaseError }
