import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import CatalogoClient from './CatalogoClient'

export default async function CatalogoPage() {
  const supabase = await createClient()

  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) redirect('/login')

  return <CatalogoClient />
}
