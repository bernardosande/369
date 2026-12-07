'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [tab, setTab] = useState<'login' | 'cadastro'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'error' | 'success'; text: string } | null>(null)

  const supabase = createClient()
  const router = useRouter()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      const text =
        error.code === 'invalid_credentials'
          ? 'E-mail ou senha inválidos.'
          : error.code === 'email_not_confirmed'
            ? 'Confirme seu e-mail antes de entrar. O link está na sua caixa de entrada.'
            : 'Não foi possível conectar ao servidor. Tente de novo em alguns minutos.'
      setMessage({ type: 'error', text })
    } else {
      router.push('/dashboard')
      router.refresh()
    }
    setLoading(false)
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
        text: 'Conta criada! Verifique seu e-mail para confirmar o cadastro.',
      })
    }
    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-brand-dark flex items-center justify-center p-4 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-brand-orange/[0.06] blur-[120px] rounded-full pointer-events-none" />
      {/* Grid texture */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40 pointer-events-none" />

      <div className="w-full max-w-[420px] relative z-10">
        {/* Logo */}
        <div className="text-center mb-12 opacity-0 animate-fade-up">
          <h1 className="brand-logo text-4xl text-center">
            <span className="text-brand-orange">369</span>
          </h1>
          <p className="text-white/30 text-[11px] mt-3 uppercase tracking-[0.3em]">Área do Aluno</p>
        </div>

        {/* Card */}
        <div className="glass-card p-8 opacity-0 animate-fade-up-delay">
          {/* Tabs */}
          <div className="flex bg-brand-dark/80 rounded-lg p-1 mb-8 border border-brand-border">
            {(['login', 'cadastro'] as const).map((t) => (
              <button
                key={t}
                onClick={() => { setTab(t); setMessage(null) }}
                className={`flex-1 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] rounded-md transition-all duration-300
                  ${tab === t
                    ? 'bg-brand-orange text-white shadow-orange-glow'
                    : 'text-white/30 hover:text-white/60'
                  }`}
              >
                {t === 'login' ? 'Entrar' : 'Criar conta'}
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={tab === 'login' ? handleLogin : handleCadastro} className="space-y-5">
            <div>
              <label className="label-field" htmlFor="email">E-mail</label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="input-dark"
              />
            </div>

            <div>
              <label className="label-field" htmlFor="password">Senha</label>
              <input
                id="password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input-dark"
              />
            </div>

            {/* Feedback */}
            {message && (
              <div className={`text-sm px-4 py-3 rounded border animate-fade-in ${
                message.type === 'error'
                  ? 'border-red-500/20 bg-red-500/5 text-red-400'
                  : 'border-green-500/20 bg-green-500/5 text-green-400'
              }`}>
                {message.text}
              </div>
            )}

            <button
              id={tab === 'login' ? 'btn-login' : 'btn-cadastro'}
              type="submit"
              disabled={loading}
              className="btn-orange w-full mt-2 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Carregando...
                </span>
              ) : (
                tab === 'login' ? 'Entrar' : 'Criar conta'
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-white/15 text-[11px] mt-10 tracking-widest uppercase opacity-0 animate-fade-up-delay2">
          &copy; {new Date().getFullYear()} 369
        </p>
      </div>
    </main>
  )
}
