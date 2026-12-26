import { useSyncExternalStore } from 'react'

// Quem aparece nas animações 3D. A escolha fica guardada no navegador.
export type Character = 'boneco' | 'bubba'

const KEY = '369:character'
const listeners = new Set<() => void>()
let current: Character | null = null

function readCharacter(): Character {
  if (current) return current
  try {
    current = localStorage.getItem(KEY) === 'bubba' ? 'bubba' : 'boneco'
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
