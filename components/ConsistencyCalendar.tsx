'use client'

import { useState, useMemo } from 'react'

type Props = {
  completedDates: string[]; // ISO date strings
  profileName: string;
  currentDayIndex: number;
  currentFocus: string;
  selectedLevelName: string;
  autoOpenShareModal?: boolean;
}

export function ConsistencyCalendar({
  completedDates,
  profileName,
  currentDayIndex,
  currentFocus,
  selectedLevelName,
  autoOpenShareModal = false,
}: Props) {
  const [isShareModalOpen, setIsShareModalOpen] = useState(autoOpenShareModal);
  const [copiedToast, setCopiedToast] = useState(false);

  // Converte array de datas ISO para um Set de YYYY-MM-DD em horário local
  const completedDateSet = useMemo(() => {
    const set = new Set<string>();
    completedDates.forEach(d => {
      const date = new Date(d);
      if (!isNaN(date.getTime())) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        set.add(`${year}-${month}-${day}`);
      }
    });
    return set;
  }, [completedDates]);

  const today = useMemo(() => new Date(), []);
  const currentYear = today.getFullYear();
  const monthName = today.toLocaleString('pt-BR', { month: 'long' });

  // Dias do mês atual
  const calendarDays = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);

    // Ajusta dia da semana (0=Dom -> 6, 1=Seg -> 0)
    let startDayOfWeek = firstDayOfMonth.getDay() - 1;
    if (startDayOfWeek === -1) startDayOfWeek = 6;

    const daysInMonth = lastDayOfMonth.getDate();
    const days: { dayNumber: number | null; dateString: string | null; isCompleted: boolean; isToday: boolean }[] = [];

    // Espaços em branco antes do 1º dia
    for (let i = 0; i < startDayOfWeek; i++) {
      days.push({ dayNumber: null, dateString: null, isCompleted: false, isToday: false });
    }

    const todayStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      days.push({
        dayNumber: d,
        dateString: dateStr,
        isCompleted: completedDateSet.has(dateStr),
        isToday: dateStr === todayStr,
      });
    }

    return days;
  }, [completedDateSet]);

  // Cálculo de Streak e estatísticas da semana
  const stats = useMemo(() => {
    let streak = 0;
    const checkDate = new Date();

    // Começa checando hoje ou ontem se hoje ainda não treinou
    const todayFormatted = `${checkDate.getFullYear()}-${String(checkDate.getMonth() + 1).padStart(2, '0')}-${String(checkDate.getDate()).padStart(2, '0')}`;
    if (!completedDateSet.has(todayFormatted)) {
      checkDate.setDate(checkDate.getDate() - 1);
    }

    while (true) {
      const dateStr = `${checkDate.getFullYear()}-${String(checkDate.getMonth() + 1).padStart(2, '0')}-${String(checkDate.getDate()).padStart(2, '0')}`;
      if (completedDateSet.has(dateStr)) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }

    // Treinos na semana atual
    const now = new Date();
    const startOfWeek = new Date(now);
    const dayOfWeek = now.getDay() || 7;
    startOfWeek.setDate(now.getDate() - dayOfWeek + 1);

    let thisWeekCount = 0;
    for (let i = 0; i < 7; i++) {
      const d = new Date(startOfWeek);
      d.setDate(startOfWeek.getDate() + i);
      const dStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      if (completedDateSet.has(dStr)) thisWeekCount++;
    }

    return { streak, thisWeekCount, totalCompleted: completedDates.length };
  }, [completedDateSet, completedDates]);

  // Texto formatado para WhatsApp
  const shareText = `🔥 *CALISTENIA 369 — CONSULTORIA*
───────────────────────────────
🏆 *Dia ${currentDayIndex} Concluído!*
💪 *Foco:* ${currentFocus}
⚡ *Nível:* ${selectedLevelName}
🔥 *Streak:* ${stats.streak} dia${stats.streak > 1 ? 's' : ''} seguido${stats.streak > 1 ? 's' : ''}
📊 *Treinos esta semana:* ${stats.thisWeekCount}/7

Bora pra cima! 🚀`;

  const handleCopyShareText = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2500);
    } catch {
      // Fallback
      alert('Texto de progresso:\n\n' + shareText);
    }
  };

  const weekDayLabels = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];

  return (
    <div className="glass-card overflow-hidden border border-brand-border p-4 sm:p-6 mb-8">
      {/* Header do Calendário & Stats */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">📅</span>
            <h3 className="font-display text-xl tracking-wide text-white capitalize">{monthName} {currentYear}</h3>
          </div>
          <p className="text-white/40 text-xs mt-0.5">Histórico de presença e consistência</p>
        </div>

        {/* Badges de Estatísticas */}
        <div className="flex items-center gap-3">
          <div className="bg-brand-orange/10 border border-brand-orange/30 px-3 py-1.5 rounded-lg flex items-center gap-2">
            <span className="text-base animate-bounce">🔥</span>
            <div>
              <div className="text-[9px] uppercase tracking-wider text-brand-orange font-semibold">Streak</div>
              <div className="font-display text-sm text-white">{stats.streak} {stats.streak === 1 ? 'dia' : 'dias'}</div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg flex items-center gap-2">
            <span className="text-base">⚡</span>
            <div>
              <div className="text-[9px] uppercase tracking-wider text-white/40 font-semibold">Nesta semana</div>
              <div className="font-display text-sm text-white">{stats.thisWeekCount}/7 treinos</div>
            </div>
          </div>

          <button
            onClick={() => setIsShareModalOpen(true)}
            className="btn-ghost !px-3 py-2 text-xs flex items-center gap-1.5 hover:text-brand-orange transition-colors ml-auto sm:ml-0"
            title="Compartilhar Progresso"
          >
            <span>📲 Compartilhar</span>
          </button>
        </div>
      </div>

      {/* Grid de Dias */}
      <div className="grid grid-cols-7 gap-1.5 text-center">
        {weekDayLabels.map((lbl, idx) => (
          <div key={idx} className="text-[11px] font-mono text-white/30 py-1 uppercase font-semibold">
            {lbl}
          </div>
        ))}

        {calendarDays.map((d, idx) => {
          if (!d.dayNumber) {
            return <div key={idx} className="h-9 sm:h-10" />;
          }

          return (
            <div
              key={idx}
              className={`h-9 sm:h-10 rounded-lg flex items-center justify-center font-mono text-xs relative transition-all ${
                d.isCompleted
                  ? 'bg-brand-orange text-black font-bold shadow-[0_0_12px_rgba(255,72,0,0.4)] scale-105'
                  : d.isToday
                  ? 'border border-brand-orange text-brand-orange font-bold bg-brand-orange/10'
                  : 'bg-white/[0.02] text-white/40 border border-white/5'
              }`}
            >
              <span>{d.dayNumber}</span>
              {d.isCompleted && (
                <span className="absolute -top-1 -right-1 text-[10px]">🔥</span>
              )}
            </div>
          );
        })}
      </div>

      {/* Modal de Compartilhamento */}
      {isShareModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="glass-card max-w-md w-full p-6 sm:p-8 border border-brand-border relative shadow-2xl">
            <button
              onClick={() => setIsShareModalOpen(false)}
              className="absolute top-4 right-4 text-white/40 hover:text-white text-lg p-1"
            >
              ✕
            </button>

            <div className="text-center mb-6">
              <span className="section-tag">Cartão de Progresso</span>
              <h3 className="font-display text-3xl text-gradient-orange mt-1">COMPARTILHAR</h3>
            </div>

            {/* Visual Card para Print */}
            <div className="bg-brand-dark border-2 border-brand-orange/40 rounded-xl p-5 mb-6 relative overflow-hidden shadow-orange-glow">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 blur-3xl rounded-full pointer-events-none" />

              <div className="flex items-center justify-between border-b border-brand-border pb-3 mb-4">
                <span className="brand-logo text-base">CALISTENIA<span className="text-brand-orange">369</span></span>
                <span className="text-[10px] font-mono text-brand-orange uppercase bg-brand-orange/10 px-2 py-0.5 rounded">
                  {selectedLevelName}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-white/50 text-xs font-mono">Aluno:</span>
                  <span className="text-white font-display text-base">{profileName}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/50 text-xs font-mono">Status Atual:</span>
                  <span className="text-brand-orange font-mono text-sm font-bold">Dia {currentDayIndex} · {currentFocus}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/50 text-xs font-mono">Streak Ativo:</span>
                  <span className="text-white font-mono text-sm">🔥 {stats.streak} dia{stats.streak > 1 ? 's' : ''} seguidos</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/50 text-xs font-mono">Total Concluído:</span>
                  <span className="text-white font-mono text-sm">🏆 {stats.totalCompleted} treinos</span>
                </div>
              </div>
            </div>

            {/* Ações */}
            <div className="space-y-3">
              <button
                onClick={handleCopyShareText}
                className="btn-orange w-full py-3.5 text-xs flex items-center justify-center gap-2 shadow-orange-glow"
              >
                <span>{copiedToast ? '✅ COPIADO!' : 'COPIAR TEXTO PARA WHATSAPP 📲'}</span>
              </button>

              <button
                onClick={() => setIsShareModalOpen(false)}
                className="btn-ghost w-full py-3 text-xs"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
