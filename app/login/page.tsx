'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { AnimationFrame } from '@/components/ExerciseAnimation'
import { Glow, Logo, Notice } from '@/components/ui'

export default function LoginPage() {
  const [tab, setTab] = useState<'login' | 'cadastro'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null)
  const [wrongPassword, setWrongPassword] = useState(false)

  const supabase = createClient()
  const router = useRouter()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setMessage(null)
    setWrongPassword(false)

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      const text =
        error.code === 'invalid_credentials'
          ? 'E-mail ou senha inválidos. Confira e tente de novo.'
          : error.code === 'email_not_confirmed'
            ? 'Confirme seu e-mail antes de entrar. O link está na sua caixa de entrada.'
            : 'Não foi possível conectar ao servidor. Tente de novo em alguns minutos.'
      setMessage({ type: 'error', text })
      setWrongPassword(error.code === 'invalid_credentials')
      setLoading(false)
    } else {
      // The button stays locked until the dashboard opens, so a second tap does not log in again
      router.push('/dashboard')
      router.refresh()
    }
  }

  async function handleCadastro(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    })

    if (error) {
      setMessage({ type: 'error', text: error.message })
    } else {
      setMessage({
        type: 'success',
        text: 'Conta criada. Confirme pelo link que enviamos para o seu e-mail.',
      })
    }
    setLoading(false)
  }

  const isLogin = tab === 'login'
  const switchTab = (next: 'login' | 'cadastro') => {
    setTab(next)
    setMessage(null)
    setWrongPassword(false)
  }

  const form = (
    <div className="flex w-full flex-col gap-[18px]">
      <div role="tablist" aria-label="Acesso" className="flex gap-[3px] rounded-[9px] border border-brand-border bg-brand-surface p-[3px]">
        {(['login', 'cadastro'] as const).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => switchTab(t)}
            className={`t-botao flex-1 rounded-[6px] px-[12px] py-[15px] transition-colors ${
              tab === t ? 'bg-brand-orange text-white' : 'text-white/50 hover:text-white/70'
            }`}
          >
            {t === 'login' ? 'Entrar' : 'Criar conta'}
          </button>
        ))}
      </div>

      <form onSubmit={isLogin ? handleLogin : handleCadastro} className="flex flex-col gap-[18px]">
        <div>
          <label className={`label-field ${wrongPassword ? '!text-red-400' : ''}`} htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="seu@email.com"
            aria-invalid={wrongPassword}
            className="input-dark"
          />
        </div>

        <div>
          <label className={`label-field ${wrongPassword ? '!text-red-400' : ''}`} htmlFor="password">Senha</label>
          <input
            id="password"
            type="password"
            required
            minLength={6}
            autoComplete={isLogin ? 'current-password' : 'new-password'}
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            aria-invalid={wrongPassword}
            className="input-dark"
          />
        </div>

        {message && <Notice tone={message.type}>{message.text}</Notice>}

        <button
          id={isLogin ? 'btn-login' : 'btn-cadastro'}
          type="submit"
          disabled={loading}
          className="btn-orange w-full"
        >
          {loading ? (isLogin ? 'Entrando…' : 'Criando conta…') : isLogin ? 'Entrar' : 'Criar conta'}
        </button>
      </form>
    </div>
  )

  return (
    <main className="relative flex min-h-[100dvh] overflow-hidden lg:items-stretch">
      {/* Painel da marca: só no desktop */}
      <aside className="hidden w-1/2 flex-col justify-between bg-brand-gray px-[72px] py-[60px] lg:flex">
        <Logo />
        <AnimationFrame animation={{ sheet: 'side', hold: true, pace: 15 }} className="aspect-video w-full max-w-[576px] rounded-[18px]" />
        <div className="flex flex-col gap-[12px]">
          <h2 className="t-titulo">Treino guiado do começo ao fim</h2>
          <p className="t-corpo max-w-[480px] text-white/70">
            Aquecimento, treino principal e desalongamento, com timer, voz e o movimento em 3D.
          </p>
        </div>
      </aside>

      <div className="relative flex flex-1 flex-col items-center justify-center gap-[36px] px-[18px] pb-[36px] pt-[48px] lg:px-[120px]">
        <Glow className="-top-[120px] left-1/2 h-[180px] w-[360px] -translate-x-1/2 lg:hidden" />

        <div className="relative flex flex-col items-center gap-[6px] lg:hidden">
          <span className="t-hero text-brand-orange">369</span>
          <span className="t-rotulo text-white/50">Área do aluno</span>
        </div>

        <div className="relative flex w-full max-w-[420px] flex-col gap-[18px]">
          <div className="hidden flex-col gap-[6px] lg:flex">
            <span className="t-rotulo text-brand-orange">Área do aluno</span>
            <h1 className="t-titulo">{isLogin ? 'Entrar' : 'Criar conta'}</h1>
          </div>
          {form}
        </div>

        <p className="t-rotulo relative text-white/50 lg:hidden" suppressHydrationWarning>
          &copy; {new Date().getFullYear()} 369
        </p>
      </div>
    </main>
  )
}
