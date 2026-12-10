import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const ownerEmail = import.meta.env.VITE_OWNER_EMAIL?.trim().toLowerCase() ?? ''
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey && ownerEmail)
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null
