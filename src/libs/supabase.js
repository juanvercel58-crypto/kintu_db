import { createClient } from '@supabase/supabase-js'
import { SUPABASE_TOKEN, SUPABASE_URL } from '../config.js'

export const supabase = createClient(SUPABASE_URL, SUPABASE_TOKEN)