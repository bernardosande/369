'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function OnboardingPage() {
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const supabase = createClient()

  async function handleSubmit() {
    if (!fullName.trim()) {
      setError('Por favor, informe seu nome.')
      return
    }

    setLoading(true)
    setError(null)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/login'); return }

    const { error: dbError } = await supabase.from('cali_profiles').upsert({
      id: user.id,
      full_name: fullName,
    })

    if (dbError) {
      console.error(dbError)
      setError(`Erro do banco: ${dbError.message || JSON.stringify(dbError)}`)
      setLoading(false)
      return
    }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <main className="min-h-screen bg-brand-dark flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[350px] bg-brand-orange/[0.05] blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-25 pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-10 animate-fade-up">
          <h1 className="brand-logo text-2xl mb-4">
            CALISTENIA <span className="text-brand-orange">369</span>
          </h1>
          <p className="text-white/40 text-sm">
            Bem-vindo ao seu diário de progressão de treinos.
          </p>
        </div>

        <div className="glass-card p-8 sm:p-10 animate-fade-up-delay">
          <div className="space-y-5">
            <div>
              <label className="label-field">Como prefere ser chamado?</label>
              <input 
                className="input-dark" 
                value={fullName}
                onChange={e => setFullName(e.target.value)} 
                placeholder="Seu nome ou apelido" 
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              />
            </div>
          </div>

          {error && (
            <p className="text-red-400 text-sm bg-red-500/5 border border-red-500/20 rounded px-4 py-3 mt-5">
              {error}
            </p>
          )}

          <div className="mt-8 pt-6 border-t border-brand-border">
            <button 
              onClick={handleSubmit} 
              className="btn-orange w-full text-[12px] py-3.5" 
              disabled={loading}
            >
              {loading ? 'Entrando...' : 'Começar a Treinar →'}
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
