import { createClient } from '@supabase/supabase-js'

// Substitua pelos seus dados reais
const SUPABASE_URL = 'https://rrcsbegnwjzbogzshtuf.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJyY3NiZWdud2p6Ym9nenNodHVmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUzODM2ODgsImV4cCI6MjA3MDk1OTY4OH0.TTw3YAWr3pxU_7UKpAtub44LyCN7tILjwxJsRmupS9c'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
