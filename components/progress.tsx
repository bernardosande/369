'use client'

import { useEffect, useState } from 'react'
import { Icon, Logo } from './ui'

const WEEK_LETTERS = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D']

export function dateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export function completedKeys(dates: string[]) {
  const keys = new Set<string>()
  for (const value of dates) {
    const date = new Date(value)
    if (!isNaN(date.getTime())) keys.add(dateKey(date))
  }
  return keys
}

// A data local só existe no navegador; no servidor o fuso pode ser outro.
export function useToday() {
  const [today, setToday] = useState<Date | null>(null)
  useEffect(() => setToday(new Date()), [])
  return today
}

function startOfWeek(today: Date) {
  const start = new Date(today)
  start.setDate(today.getDate() - ((today.getDay() + 6) % 7))
  return start
}

export function progressStats(done: Set<string>, today: Date | null) {
  if (!today) return { streak: 0, weekCount: 0, monthCount: 0, doneToday: false }
  const check = new Date(today)
  if (!done.has(dateKey(check))) check.setDate(check.getDate() - 1)
  let streak = 0
  while (done.has(dateKey(check))) {
    streak++
    check.setDate(check.getDate() - 1)
  }
  const start = startOfWeek(today)
  let weekCount = 0
  for (let i = 0; i < 7; i++) {
    const day = new Date(start)
    day.setDate(start.getDate() + i)
    if (done.has(dateKey(day))) weekCount++
  }
  const monthPrefix = dateKey(today).slice(0, 8)
  const monthCount = [...done].filter(key => key.startsWith(monthPrefix)).length
  return { streak, weekCount, monthCount, doneToday: done.has(dateKey(today)) }
}

export const monthName = (today: Date) => today.toLocaleString('pt-BR', { month: 'long' })
export const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`

export function WeekStrip({ done, today }: { done: Set<string>; today: Date | null }) {
  const start = today ? startOfWeek(today) : null
  return (
    <ol className="flex justify-between">
      {WEEK_LETTERS.map((letter, index) => {
        const day = start ? new Date(start.getFullYear(), start.getMonth(), start.getDate() + index) : null
        const isDone = !!day && done.has(dateKey(day))
        const isToday = !!day && !!today && dateKey(day) === dateKey(today)
        return (
          <li key={index} className="flex flex-col items-center gap-[6px]">
            <span className={`t-rotulo ${isToday && !isDone ? 'text-brand-orange' : 'text-white/50'}`}>{letter}</span>
            <span
              className={`t-valor flex size-[42px] items-center justify-center rounded-[9px] ${
                isDone ? 'bg-brand-orange' : isToday ? 'border border-brand-orange text-white' : 'border border-brand-border text-white/50'
              }`}
            >
              {isDone ? <Icon name="check" size={18} /> : day?.getDate()}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

export function MonthCalendar({ done, today }: { done: Set<string>; today: Date }) {
  const year = today.getFullYear()
  const month = today.getMonth()
  const blanks = (new Date(year, month, 1).getDay() + 6) % 7
  const days = new Date(year, month + 1, 0).getDate()
  const cells: (number | null)[] = [...Array(blanks).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]
  while (cells.length % 7) cells.push(null)

  return (
    <div className="w-fit rounded-[18px] border border-brand-border bg-brand-gray px-[12px] py-[18px]">
      <div className="grid grid-cols-[repeat(7,42px)] gap-[6px]">
        {WEEK_LETTERS.map((letter, index) => (
          <span key={index} className="t-rotulo text-center text-white/50">{letter}</span>
        ))}
        {cells.map((day, index) => {
          if (!day) return <span key={index} className="size-[42px]" />
          const key = dateKey(new Date(year, month, day))
          const isDone = done.has(key)
          const isToday = key === dateKey(today)
          return (
            <span
              key={index}
              className={`t-valor flex size-[42px] items-center justify-center rounded-[9px] ${
                isDone ? 'bg-brand-orange text-white' : isToday ? 'border border-brand-orange text-white' : 'border border-brand-border text-white/50'
              }`}
            >
              {day}
            </span>
          )
        })}
      </div>
    </div>
  )
}

export function StatCard({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="flex flex-1 flex-col gap-[6px] rounded-[18px] border border-brand-border bg-brand-gray p-[18px]">
      <span className="t-titulo">{value}</span>
      <span className="t-rotulo text-white/50">{label}</span>
    </div>
  )
}

export type ShareInfo = {
  name: string
  monthCount: number
  month: string
  streak: number
  doneToday: boolean
  weekCount: number
  totalCompleted: number
  workoutLine?: string
}

export function ProgressCard({ info }: { info: ShareInfo }) {
  const rows: [string, string][] = [
    ['Aluno', info.name],
    ['Sequência', plural(info.streak, 'dia seguido', 'dias seguidos')],
    ['Treino de hoje', info.doneToday ? 'Concluído' : 'Pendente'],
  ]
  return (
    <div className="flex w-full flex-col gap-[18px] rounded-[18px] border border-brand-orange/30 bg-brand-dark p-[24px]">
      <Logo />
      <div className="flex flex-col gap-[6px]">
        <span className="t-hero text-brand-orange">{info.monthCount}</span>
        <span className="t-corpo text-white/70">{info.monthCount === 1 ? 'treino' : 'treinos'} em {info.month}</span>
      </div>
      {rows.map(([label, value]) => (
        <div key={label} className="flex items-center justify-between gap-[12px]">
          <span className="t-rotulo text-white/50">{label}</span>
          <span className="t-valor text-right">{value}</span>
        </div>
      ))}
    </div>
  )
}

function shareText(info: ShareInfo) {
  const sharedWorkout = info.workoutLine ?? `🏆 *Treinos concluídos:* ${info.totalCompleted}`
  return `🔥 *CALISTENIA 369 — CONSULTORIA*
───────────────────────────────
${sharedWorkout}
🔥 *Streak:* ${info.streak} dia${info.streak > 1 ? 's' : ''} seguido${info.streak > 1 ? 's' : ''}
📊 *Treinos esta semana:* ${info.weekCount}/7

Bora pra cima! 🚀`
}

export function CopyShareButton({ info }: { info: ShareInfo }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    const text = shareText(info)
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      alert('Texto de progresso:\n\n' + text)
    }
  }
  return (
    <button type="button" onClick={copy} className="btn-orange w-full">
      <span aria-live="polite">{copied ? 'Texto copiado' : 'Copiar texto para o WhatsApp'}</span>
    </button>
  )
}

export function ShareSheet({ info, onClose }: { info: ShareInfo; onClose: () => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 md:items-center md:p-[24px]" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-title"
        onClick={event => event.stopPropagation()}
        className="flex w-full flex-col items-center gap-[18px] rounded-t-[18px] border border-brand-border bg-brand-gray px-[18px] pb-[36px] pt-[12px] md:max-w-[420px] md:rounded-[18px] md:p-[24px]"
      >
        <span aria-hidden className="h-[6px] w-[48px] rounded-full bg-brand-border2 md:hidden" />
        <div className="flex w-full flex-col gap-[6px]">
          <span className="t-rotulo text-brand-orange">Cartão de progresso</span>
          <h2 id="share-title" className="t-titulo">Compartilhar</h2>
        </div>
        <ProgressCard info={info} />
        <CopyShareButton info={info} />
        <button type="button" onClick={onClose} className="btn-ghost w-full">Fechar</button>
      </div>
    </div>
  )
}
