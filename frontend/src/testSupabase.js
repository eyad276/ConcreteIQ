import { supabase } from './lib/supabase'

export async function testSupabaseConnection() {
  const { data, error } = await supabase
    .from('products')
    .select('code, name_en')
    .limit(5)

  if (error) {
    console.error('Supabase connection error:', error)
    return
  }

  console.log('Supabase products:', data)
}