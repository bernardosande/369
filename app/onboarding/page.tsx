'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Glow, Notice } from '@/components/ui'

export default function OnboardingPage() {
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const supabase = createClient()

  async function handleSubmit() {
    if (!fullName.trim()) {
      setError('Escreva um nome ou apelido para continuar.')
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
      setError('Não foi possível salvar o nome. Tente de novo em alguns minutos.')
      setLoading(false)
      return
    }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <main className="relative flex min-h-[100dvh] flex-col overflow-hidden px-[18px] pb-[36px] pt-[48px] lg:items-center lg:justify-center">
      <Glow className="-top-[120px] left-1/2 h-[180px] w-[360px] -translate-x-1/2 lg:-top-[180px] lg:h-[300px] lg:w-[600px]" />

      <form
        onSubmit={e => { e.preventDefault(); void handleSubmit() }}
        className="relative mx-auto flex w-full max-w-[480px] flex-col gap-[24px]"
      >
        <div className="flex flex-col gap-[12px]">
          <span className="t-rotulo text-brand-orange">Bem-vindo ao 369</span>
          <h1 className="t-titulo">Como prefere ser chamado?</h1>
          <p className="t-corpo text-white/70">
            Usamos o nome no painel e no cartão que você compartilha depois de cada treino.
          </p>
        </div>

        <div>
          <label className="label-field" htmlFor="full-name">Nome ou apelido</label>
          <input
            id="full-name"
            className="input-dark"
            value={fullName}
            onChange={e => setFullName(e.target.value)}
            placeholder="Seu nome ou apelido"
            autoComplete="nickname"
            aria-invalid={!!error}
          />
        </div>

        {error && <Notice tone="error">{error}</Notice>}

        <button type="submit" className="btn-orange w-full" disabled={loading}>
          {loading ? 'Salvando…' : 'Começar a treinar'}
        </button>
      </form>
    </main>
  )
}
