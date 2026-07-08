# 🏋️ Registro Geral de Treinos e Vídeos - Blauzengang App

Este documento atua como o registro e ambiente centralizado para visualizar, auditar e administrar todos os treinos, exercícios e vídeos do aplicativo **Blauzengang / Calistenia369**.

---

## 📌 Como editar manualmente os vídeos no app sem gastar tokens de IA:

1. Abra o arquivo **`data/workouts.json`** no seu editor de texto (ex: VS Code).
2. Localize o exercício pelo **ID** (ex: `"a1_1"`) ou pelo **Nome** (ex: `"Flexão"`).
3. Altere o valor de `"videoId"` para o código do novo vídeo do YouTube.
   - **Exemplo**: Se o link do novo vídeo for `https://www.youtube.com/watch?v=edxiJ-s1GA0`, o código que você deve colar no `"videoId"` é **`edxiJ-s1GA0`**.
4. Salve o arquivo! As alterações entrarão em vigor **imediatamente** no aplicativo, inclusive na página de catálogo, sem precisar alterar código TypeScript nem recompilar a aplicação.

> 💡 **Dica**: Você também pode auditar visualmente os vídeos diretamente dentro do aplicativo acessando a nova página **"📋 Catálogo & Vídeos" (`/catalogo`)** no topo do painel.

---

## 🔥 Aquecimento Padrão (Default Warmup)
*Usado por padrão nos Dias 1, 3, 4, 6, 7 e 9.*

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `w_1` | Mobilidade de Ombros | Tempo | 1x | 60 SEGS | `Na765G7QK5U` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=Na765G7QK5U) |
| `w_2` | Rotação Torácica | Reps | 1x | 10 Cada Lado | `EHZJns1bXPM` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=EHZJns1bXPM) |

---

## 🧘 Desalongamento Padrão (Default Cooldown)
*Usado por padrão nos Dias 1, 3, 4, 6, 7 e 9.*

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `cd_1` | Alongamento Peitoral | Tempo | 1x | 60 SEGS | `Cka38QWoVeY` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=Cka38QWoVeY) |
| `cd_2` | Posição da Criança | Tempo | 1x | 60 SEGS | `zauSHHqcfGM` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=zauSHHqcfGM) |

---

## 🏋️ DIA 1: Superiores (Nível 1)

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `a1_1` | Flexão | Reps | 3x | 3 RPE | `edxiJ-s1GA0` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=edxiJ-s1GA0) |
| `a1_2` | Flexão Joelho | Reps | 3x | 6 RPE | `CMMIgELFtiI` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=CMMIgELFtiI) |
| `a1_3` | Prancha Alta | Tempo | 3x | 30 SEGS | `Vx5Cf1lP3g0` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=Vx5Cf1lP3g0) |
| `a1_4` | Prancha Baixa | Tempo | 3x | 30 SEGS | `Qt_pARyRKZI` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=Qt_pARyRKZI) |
| `a1_5` | Prancha Lateral (E) | Tempo | 3x | 15 SEGS | `BSbTD2PWt5A` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=BSbTD2PWt5A) |
| `a1_6` | Prancha Lateral (D) | Tempo | 3x | 15 SEGS | `BSbTD2PWt5A` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=BSbTD2PWt5A) |

---

## 🦵 DIA 2: Inferiores (Nível 1)
*Este dia possui aquecimento e desalongamento específicos.*

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `w_b1_1` | Mobilidade de Quadril (Aquecimento) | Tempo | 1x | 60 SEGS | `m51AZSXMvEA` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=m51AZSXMvEA) |
| `w_b1_2` | Agachamento Livre (Leve) (Aquecimento) | Reps | 1x | 15 Reps | `FcQ77QxcotE` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=FcQ77QxcotE) |
| `b1_1` | Agachamento Búlgaro (Cada perna) | Reps | 3x | 3 Reps | `qHDB5HkOrrs` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=qHDB5HkOrrs) |
| `b1_2` | Agachamento Normal | Reps | 3x | 6 Reps | `FcQ77QxcotE` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=FcQ77QxcotE) |
| `b1_3` | Isometria Agachamento (Cadeirinha) | Tempo | 3x | 30 SEGS | `mDdLC-yKudY` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=mDdLC-yKudY) |
| `b1_4` | Panturrilha em Pé | Reps | 3x | 15 Reps | `RHJIiWflo_s` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=RHJIiWflo_s) |
| `cd_b1_1` | Alongamento Posterior de Coxa (Desalongamento) | Tempo | 1x | 60 SEGS | `jDFH__6aRGQ` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=jDFH__6aRGQ) |
| `cd_b1_2` | Alongamento Quadríceps (Desalongamento) | Tempo | 1x | 60 SEGS | `Rt45IWGdSuk` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=Rt45IWGdSuk) |

---

## 🏃 DIA 3: Cardio (Nível 1)

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `c1_1` | Polichinelo | Tempo | 3x | 30 SEGS | `ov_GegSP7gY` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=ov_GegSP7gY) |
| `c1_2` | Mountain Climbers | Tempo | 3x | 30 SEGS | `bTAnnkjzw88` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=bTAnnkjzw88) |
| `c1_3` | Burpee (sem flexão) | Tempo | 3x | 15 SEGS | `68XOZKsvF5M` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=68XOZKsvF5M) |
| `c1_4` | Corrida Estacionária (High Knees) | Tempo | 3x | 15 SEGS | `GjTALVhkSuw` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=GjTALVhkSuw) |

---

## 🏋️ DIA 4: Superiores (Nível 2)

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `a2_1` | Flexão | Reps | 3x | 6 RPE | `edxiJ-s1GA0` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=edxiJ-s1GA0) |
| `a2_2` | Flexão Joelho | Reps | 3x | 6-9 RPE | `CMMIgELFtiI` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=CMMIgELFtiI) |
| `a2_3` | Prancha Alta | Tempo | 2x | 45 SEGS | `Vx5Cf1lP3g0` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=Vx5Cf1lP3g0) |
| `a2_4` | Prancha Baixa | Tempo | 2x | 45 SEGS | `Qt_pARyRKZI` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=Qt_pARyRKZI) |
| `a2_5` | Prancha Lateral (E) | Tempo | 2x | 30 SEGS | `BSbTD2PWt5A` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=BSbTD2PWt5A) |
| `a2_6` | Prancha Lateral (D) | Tempo | 2x | 30 SEGS | `BSbTD2PWt5A` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=BSbTD2PWt5A) |

---

## 🦵 DIA 5: Inferiores (Nível 2)
*Este dia possui aquecimento e desalongamento específicos.*

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `w_b2_1` | Mobilidade de Quadril (Aquecimento) | Tempo | 1x | 60 SEGS | `m51AZSXMvEA` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=m51AZSXMvEA) |
| `w_b2_2` | Agachamento Livre (Leve) (Aquecimento) | Reps | 1x | 15 Reps | `FcQ77QxcotE` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=FcQ77QxcotE) |
| `b2_1` | Agachamento Búlgaro (Cada perna) | Reps | 3x | 6 Reps | `qHDB5HkOrrs` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=qHDB5HkOrrs) |
| `b2_2` | Agachamento Normal | Reps | 3x | 6-9 Reps | `FcQ77QxcotE` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=FcQ77QxcotE) |
| `b2_3` | Isometria Agachamento (Cadeirinha) | Tempo | 2x | 45 SEGS | `mDdLC-yKudY` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=mDdLC-yKudY) |
| `b2_4` | Panturrilha em Pé | Reps | 3x | 20 Reps | `RHJIiWflo_s` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=RHJIiWflo_s) |
| `cd_b2_1` | Alongamento Posterior de Coxa (Desalongamento) | Tempo | 1x | 60 SEGS | `jDFH__6aRGQ` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=jDFH__6aRGQ) |
| `cd_b2_2` | Alongamento Quadríceps (Desalongamento) | Tempo | 1x | 60 SEGS | `Rt45IWGdSuk` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=Rt45IWGdSuk) |

---

## 🏃 DIA 6: Cardio (Nível 2)

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `c2_1` | Polichinelo | Tempo | 2x | 45 SEGS | `ov_GegSP7gY` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=ov_GegSP7gY) |
| `c2_2` | Mountain Climbers | Tempo | 2x | 45 SEGS | `bTAnnkjzw88` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=bTAnnkjzw88) |
| `c2_3` | Burpee (sem flexão) | Tempo | 2x | 30 SEGS | `68XOZKsvF5M` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=68XOZKsvF5M) |
| `c2_4` | Corrida Estacionária (High Knees) | Tempo | 2x | 30 SEGS | `GjTALVhkSuw` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=GjTALVhkSuw) |

---

## 🏋️ DIA 7: Superiores (Nível 3)

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `a3_1` | Flexão | Reps | 3x | 9 RPE | `b_InAysKqSg` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=b_InAysKqSg) |
| `a3_2` | Flexão Joelho | Reps | 3x | 9-12 RPE | `CMMIgELFtiI` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=CMMIgELFtiI) |
| `a3_3` | Prancha Alta | Tempo | 2x | 60 SEGS | `Vx5Cf1lP3g0` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=Vx5Cf1lP3g0) |
| `a3_4` | Prancha Baixa | Tempo | 1x | 90 SEGS | `Qt_pARyRKZI` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=Qt_pARyRKZI) |
| `a3_5` | Prancha Lateral (E) | Tempo | 2x | 45 SEGS | `BSbTD2PWt5A` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=BSbTD2PWt5A) |
| `a3_6` | Prancha Lateral (D) | Tempo | 2x | 45 SEGS | `BSbTD2PWt5A` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=BSbTD2PWt5A) |

---

## 🦵 DIA 8: Inferiores (Nível 3)
*Este dia possui aquecimento e desalongamento específicos.*

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `w_b3_1` | Mobilidade de Quadril (Aquecimento) | Tempo | 1x | 60 SEGS | `m51AZSXMvEA` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=m51AZSXMvEA) |
| `w_b3_2` | Agachamento Livre (Leve) (Aquecimento) | Reps | 1x | 15 Reps | `FcQ77QxcotE` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=FcQ77QxcotE) |
| `b3_1` | Agachamento Búlgaro (Cada perna) | Reps | 3x | 9 Reps | `qHDB5HkOrrs` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=qHDB5HkOrrs) |
| `b3_2` | Agachamento Normal | Reps | 3x | 9-12 Reps | `FcQ77QxcotE` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=FcQ77QxcotE) |
| `b3_3` | Isometria Agachamento (Cadeirinha) | Tempo | 2x | 60 SEGS | `mDdLC-yKudY` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=mDdLC-yKudY) |
| `b3_4` | Panturrilha em Pé | Reps | 3x | 25 Reps | `RHJIiWflo_s` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=RHJIiWflo_s) |
| `cd_b3_1` | Alongamento Posterior de Coxa (Desalongamento) | Tempo | 1x | 60 SEGS | `jDFH__6aRGQ` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=jDFH__6aRGQ) |
| `cd_b3_2` | Alongamento Quadríceps (Desalongamento) | Tempo | 1x | 60 SEGS | `Rt45IWGdSuk` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=Rt45IWGdSuk) |

---

## 🏃 DIA 9: Cardio (Nível 3)

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `c3_1` | Polichinelo | Tempo | 2x | 60 SEGS | `ov_GegSP7gY` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=ov_GegSP7gY) |
| `c3_2` | Mountain Climbers | Tempo | 2x | 60 SEGS | `bTAnnkjzw88` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=bTAnnkjzw88) |
| `c3_3` | Burpee (sem flexão) | Tempo | 2x | 45 SEGS | `68XOZKsvF5M` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=68XOZKsvF5M) |
| `c3_4` | Corrida Estacionária (High Knees) | Tempo | 2x | 45 SEGS | `GjTALVhkSuw` | [▶️ Assistir no YouTube](https://www.youtube.com/watch?v=GjTALVhkSuw) |
