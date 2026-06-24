import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import DashboardClient from './DashboardClient'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) redirect('/login')

  // Busca o perfil do aluno na tabela cali_profiles
  const { data: profile } = await supabase
    .from('cali_profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  return <DashboardClient user={user} profile={profile} />
}
