import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type IconName = 'voltar' | 'fechar' | 'voz' | 'menu' | 'seta' | 'check' | 'compartilhar' | 'play' | 'selecao'

export function Icon({ name, size = 24, className = '' }: { name: IconName; size?: number; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/icons/${name}.svg`} width={size} height={size} alt="" aria-hidden className={`shrink-0 ${className}`} />
}

export function IconButton({
  icon,
  label,
  large = false,
  dimmed = false,
  className = '',
  ...props
}: { icon: IconName; label: string; large?: boolean; dimmed?: boolean } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" aria-label={label} title={label} className={`icon-btn ${large ? '!size-[57px]' : ''} ${className}`} {...props}>
      <Icon name={icon} className={dimmed ? 'opacity-40' : ''} />
    </button>
  )
}

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`brand-logo ${className}`}>
      CALISTENIA<span className="text-brand-orange">369</span>
    </span>
  )
}

// Brilho laranja do topo das telas (acao/primaria a 8%, desfocado)
export function Glow({ className = '' }: { className?: string }) {
  return <div aria-hidden className={`pointer-events-none absolute rounded-full bg-brand-orange opacity-[0.08] blur-[75px] ${className}`} />
}

export function Notice({ tone, children }: { tone: 'error' | 'success'; children: ReactNode }) {
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`t-corpo rounded-[9px] border p-[15px] ${
        tone === 'error'
          ? 'border-red-400/40 bg-red-400/[0.12] text-red-400'
          : 'border-brand-orange/30 bg-brand-orange/[0.12] text-white'
      }`}
    >
      {children}
    </div>
  )
}
