import { useSyncExternalStore } from 'react'

// Quem aparece nas animações 3D. A escolha fica guardada no navegador.
export const CHARACTERS = ['boneco', 'bubba', 'ybot', 'xbot'] as const
export type Character = (typeof CHARACTERS)[number]

const KEY = '369:character'
const listeners = new Set<() => void>()
let current: Character | null = null

function readCharacter(): Character {
  if (current) return current
  try {
    const saved = localStorage.getItem(KEY)
    current = CHARACTERS.find(character => character === saved) ?? 'boneco'
  } catch {
    current = 'boneco'
  }
  return current
}

export function setCharacter(character: Character) {
  current = character
  try {
    localStorage.setItem(KEY, character)
  } catch {
    // Sem armazenamento, a escolha vale até a página ser recarregada.
  }
  listeners.forEach(notify => notify())
}

function subscribe(notify: () => void) {
  listeners.add(notify)
  return () => { listeners.delete(notify) }
}

export function useCharacter(): Character {
  return useSyncExternalStore(subscribe, readCharacter, () => 'boneco')
}
