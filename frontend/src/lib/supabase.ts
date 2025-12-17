import { createClient } from '@supabase/supabase-js'

declare global {
  interface Window {
    __SUPABASE_URL__?: string
    __SUPABASE_ANON_KEY__?: string
  }
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || window.__SUPABASE_URL__ || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || window.__SUPABASE_ANON_KEY__ || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
