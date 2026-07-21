// ── Módulo de Síntese de Voz (Web Speech API) ────────────────
let isVoiceMuted = false;

export function setVoiceMuted(muted: boolean) {
  isVoiceMuted = muted;
  if (muted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function getVoiceMuted(): boolean {
  return isVoiceMuted;
}

export function speak(text: string) {
  if (isVoiceMuted) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

  try {
    // Cancela áudios anteriores para não acumular na fila
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 1.05; // Ritmo levemente acelerado e dinâmico
    utterance.pitch = 1.0;

    // Tenta selecionar uma voz em português se disponível
    const voices = window.speechSynthesis.getVoices();
    const ptVoice = voices.find(v => v.lang.startsWith('pt'));
    if (ptVoice) {
      utterance.voice = ptVoice;
    }

    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.warn('Erro ao reproduzir síntese de voz:', err);
  }
}

export function announceExerciseStart(exerciseName: string, setNumber: number, totalSets: number) {
  speak(`${exerciseName}. Série ${setNumber} de ${totalSets}. Valendo!`);
}

export function announceRestStart(duration: number, nextExerciseName?: string) {
  if (nextExerciseName) {
    speak(`Descanso de ${duration} segundos. Próximo: ${nextExerciseName}.`);
  } else {
    speak(`Descanso de ${duration} segundos.`);
  }
}

export function announceHalfTime() {
  speak('Metade do tempo!');
}

export function announceFiveSeconds() {
  speak('Faltam 5 segundos!');
}

export function announceWorkoutComplete() {
  speak('Treino concluído! Excelente trabalho!');
}
