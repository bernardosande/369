'use client'

import { setCharacter, useCharacter, type Character } from '@/lib/character'
import { AnimationFrame } from './ExerciseAnimation'

export const CHARACTER_OPTIONS: { id: Character; label: string; sheet: string }[] = [
  { id: 'boneco', label: 'Boneco', sheet: 'shoulderroll' },
  { id: 'bubba', label: 'Bubba', sheet: 'bubba/shoulderroll' },
  { id: 'ybot', label: 'Y Bot', sheet: 'ybot/shoulderroll' },
  { id: 'xbot', label: 'X Bot', sheet: 'xbot/shoulderroll' },
]

// Escolha do personagem das animações, dentro do menu do painel
export function CharacterPicker() {
  const character = useCharacter()

  return (
    <div role="group" aria-labelledby="personagem-label" className="flex flex-col gap-[9px] p-[12px]">
      <span id="personagem-label" className="t-rotulo text-white/50">Personagem 3D</span>
      <div className="grid grid-cols-2 gap-[9px]">
        {CHARACTER_OPTIONS.map(({ id, label, sheet }) => {
          const isSelected = id === character
          return (
            <button
              key={id}
              type="button"
              role="menuitemradio"
              aria-checked={isSelected}
              onClick={() => setCharacter(id)}
              className={`overflow-hidden rounded-[9px] border transition-colors ${
                isSelected ? 'border-brand-orange bg-brand-orange/[0.12]' : 'border-brand-border2 hover:border-white/30'
              }`}
            >
              <span className="relative block aspect-square overflow-hidden">
                {/* Aproxima o quadro da cabeça ao quadril */}
                <AnimationFrame animation={{ sheet, hold: false, pace: 1 }} className="absolute left-1/2 top-[-36%] aspect-video h-[225%] -translate-x-1/2" />
              </span>
              <span className={`t-destaque block py-[6px] ${isSelected ? '' : 'text-white/70'}`}>{label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
