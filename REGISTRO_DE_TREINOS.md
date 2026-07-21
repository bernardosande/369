# 🏋️ Registro Geral de Treinos e Vídeos - Calistenia 369

Este documento atua como registro centralizado para visualizar, auditar e administrar todos os treinos, exercícios e vídeos do aplicativo **Calistenia 369**.

---

## 📌 Como editar manualmente os vídeos no app sem gastar tokens de IA:

1. Abra o arquivo **`data/workouts.json`** no seu editor de texto (ex: VS Code).
2. Localize o exercício pelo **ID** (ex: `"s1_1"`) ou pelo **Nome** (ex: `"Flexão na Parede"`).
3. Altere o valor de `"videoId"` para o código do novo vídeo do YouTube.
   - **Exemplo**: Se o link do novo vídeo for `https://www.youtube.com/watch?v=a6YHbXD2XlU`, o código que você deve colar no `"videoId"` é **`a6YHbXD2XlU`**.
4. Salve o arquivo! As alterações entrarão em vigor **imediatamente** no aplicativo.

> 💡 **Dica**: Você também pode auditar visualmente os vídeos diretamente dentro do aplicativo acessando a nova página **"📋 Catálogo & Vídeos" (`/catalogo`)** no topo do painel.

---

## 🎯 Estrutura de Níveis

O app possui 3 focos de treino (**Superiores**, **Inferiores**, **Cardio**) que se alternam ciclicamente a cada dia. Para cada foco, existem 3 níveis de intensidade:

| Nível | Emoji | Duração Total | Aquecimento | Treino Principal | Descanso Séries | Descanso Blocos | Público |
|---|---|---|---|---|---|---|---|
| **Iniciante** | 🟢 | ~15 min | ~3 min | ~12 min | 20s | 45s | Idosos, crianças, sedentários, mobilidade restrita |
| **Intermediário** | 🟡 | ~18 min | ~3 min | ~15 min | 15s | 30s | Pessoas ativas migrando para calistenia |
| **Avançado** | 🔴 | ~21 min | ~3 min | ~18 min | 10s | 30s | Shape definido, técnica apurada, alto volume |

O aluno escolhe o nível **antes de cada treino**, podendo variar conforme a disposição do dia.

---

## 🔥 Aquecimentos

### Superiores & Cardio

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `w_u1` | Mobilidade de Ombros | Tempo | 1x | 60 SEGS | `Na765G7QK5U` | [▶️ YouTube](https://www.youtube.com/watch?v=Na765G7QK5U) |
| `w_u2` | Rotação Torácica | Reps | 1x | 10 Cada Lado | `EHZJns1bXPM` | [▶️ YouTube](https://www.youtube.com/watch?v=EHZJns1bXPM) |
| `w_u3` | Circundução de Braços | Tempo | 1x | 30 SEGS | `6Flqx1ORm1A` | [▶️ YouTube](https://www.youtube.com/watch?v=6Flqx1ORm1A) |

### Inferiores

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `w_l1` | Mobilidade de Quadril | Tempo | 1x | 60 SEGS | `m51AZSXMvEA` | [▶️ YouTube](https://www.youtube.com/watch?v=m51AZSXMvEA) |
| `w_l2` | Agachamento Livre (Leve) | Reps | 1x | 15 Reps | `l8z1s2Zp9gY` | [▶️ YouTube](https://www.youtube.com/watch?v=l8z1s2Zp9gY) |
| `w_l3` | Balanço de Perna | Tempo | 1x | 30 SEGS | `gBz6Gy5aaKg` | [▶️ YouTube](https://www.youtube.com/watch?v=gBz6Gy5aaKg) |

---

## 🧘 Desalongamentos

### Superiores & Cardio

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `cd_u1` | Alongamento Peitoral | Tempo | 1x | 60 SEGS | `Cka38QWoVeY` | [▶️ YouTube](https://www.youtube.com/watch?v=Cka38QWoVeY) |
| `cd_u2` | Posição da Criança | Tempo | 1x | 60 SEGS | `zauSHHqcfGM` | [▶️ YouTube](https://www.youtube.com/watch?v=zauSHHqcfGM) |

### Inferiores

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `cd_l1` | Alongamento Posterior de Coxa | Tempo | 1x | 60 SEGS | `jDFH__6aRGQ` | [▶️ YouTube](https://www.youtube.com/watch?v=jDFH__6aRGQ) |
| `cd_l2` | Alongamento Quadríceps | Tempo | 1x | 60 SEGS | `Rt45IWGdSuk` | [▶️ YouTube](https://www.youtube.com/watch?v=Rt45IWGdSuk) |

---

## 🏋️ SUPERIORES

### 🟢 Iniciante

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `s1_1` | Flexão na Parede | Reps | 3x | 10 Reps | `a6YHbXD2XlU` | [▶️ YouTube](https://www.youtube.com/watch?v=a6YHbXD2XlU) |
| `s1_2` | Flexão Inclinada (Mesa/Banco) | Reps | 3x | 6 Reps | `4dF1DOWzf20` | [▶️ YouTube](https://www.youtube.com/watch?v=4dF1DOWzf20) |
| `s1_3` | Prancha com Joelhos | Tempo | 3x | 20 SEGS | `ASdvN_XEl_c` | [▶️ YouTube](https://www.youtube.com/watch?v=ASdvN_XEl_c) |
| `s1_4` | Prancha na Parede | Tempo | 3x | 20 SEGS | `pSHjTRCQxIw` | [▶️ YouTube](https://www.youtube.com/watch?v=pSHjTRCQxIw) |
| `s1_5` | Retração Escapular em Pé | Reps | 2x | 10 Reps | `JObYtU7Y7ag` | [▶️ YouTube](https://www.youtube.com/watch?v=JObYtU7Y7ag) |
| `s1_6` | Elevação Lateral de Braços | Tempo | 2x | 15 SEGS | `FeJP4E4Z_nY` | [▶️ YouTube](https://www.youtube.com/watch?v=FeJP4E4Z_nY) |

### 🟡 Intermediário

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `s2_1` | Flexão | Reps | 3x | 6 RPE | `edxiJ-s1GA0` | [▶️ YouTube](https://www.youtube.com/watch?v=edxiJ-s1GA0) |
| `s2_2` | Flexão Joelho | Reps | 3x | 8 RPE | `CMMIgELFtiI` | [▶️ YouTube](https://www.youtube.com/watch?v=CMMIgELFtiI) |
| `s2_3` | Prancha Alta | Tempo | 3x | 30 SEGS | `Vx5Cf1lP3g0` | [▶️ YouTube](https://www.youtube.com/watch?v=Vx5Cf1lP3g0) |
| `s2_4` | Prancha Baixa | Tempo | 3x | 30 SEGS | `Qt_pARyRKZI` | [▶️ YouTube](https://www.youtube.com/watch?v=Qt_pARyRKZI) |
| `s2_5` | Prancha Lateral (E) | Tempo | 2x | 20 SEGS | `BSbTD2PWt5A` | [▶️ YouTube](https://www.youtube.com/watch?v=BSbTD2PWt5A) |
| `s2_6` | Prancha Lateral (D) | Tempo | 2x | 20 SEGS | `BSbTD2PWt5A` | [▶️ YouTube](https://www.youtube.com/watch?v=BSbTD2PWt5A) |

### 🔴 Avançado

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `s3_1` | Flexão | Reps | 4x | 10 RPE | `edxiJ-s1GA0` | [▶️ YouTube](https://www.youtube.com/watch?v=edxiJ-s1GA0) |
| `s3_2` | Flexão Joelho | Reps | 4x | 12 RPE | `CMMIgELFtiI` | [▶️ YouTube](https://www.youtube.com/watch?v=CMMIgELFtiI) |
| `s3_3` | Prancha Alta | Tempo | 2x | 60 SEGS | `Vx5Cf1lP3g0` | [▶️ YouTube](https://www.youtube.com/watch?v=Vx5Cf1lP3g0) |
| `s3_4` | Prancha Baixa | Tempo | 2x | 60 SEGS | `Qt_pARyRKZI` | [▶️ YouTube](https://www.youtube.com/watch?v=Qt_pARyRKZI) |
| `s3_5` | Prancha Lateral (E) | Tempo | 3x | 30 SEGS | `BSbTD2PWt5A` | [▶️ YouTube](https://www.youtube.com/watch?v=BSbTD2PWt5A) |
| `s3_6` | Prancha Lateral (D) | Tempo | 3x | 30 SEGS | `BSbTD2PWt5A` | [▶️ YouTube](https://www.youtube.com/watch?v=BSbTD2PWt5A) |

---

## 🦵 INFERIORES

### 🟢 Iniciante

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `i1_1` | Agachamento na Cadeira (Box Squat) | Reps | 3x | 8 Reps | `HqzgenMOOQg` | [▶️ YouTube](https://www.youtube.com/watch?v=HqzgenMOOQg) |
| `i1_2` | Elevação de Pélvis (Ponte Glútea) | Reps | 3x | 10 Reps | `OUgsJ8-Vi0E` | [▶️ YouTube](https://www.youtube.com/watch?v=OUgsJ8-Vi0E) |
| `i1_3` | Abdução de Quadril em Pé | Reps | 2x | 10 Cada Lado | `c2JGTBs5GPk` | [▶️ YouTube](https://www.youtube.com/watch?v=c2JGTBs5GPk) |
| `i1_4` | Panturrilha em Pé (com Apoio) | Reps | 2x | 12 Reps | `RHJIiWflo_s` | [▶️ YouTube](https://www.youtube.com/watch?v=RHJIiWflo_s) |
| `i1_5` | Isometria na Parede (Cadeirinha Leve) | Tempo | 2x | 15 SEGS | `mDdLC-yKudY` | [▶️ YouTube](https://www.youtube.com/watch?v=mDdLC-yKudY) |

### 🟡 Intermediário

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `i2_1` | Agachamento Búlgaro (Cada perna) | Reps | 3x | 6 Reps | `qHDB5HkOrrs` | [▶️ YouTube](https://www.youtube.com/watch?v=qHDB5HkOrrs) |
| `i2_2` | Agachamento Normal | Reps | 3x | 8 Reps | `FcQ77QxcotE` | [▶️ YouTube](https://www.youtube.com/watch?v=FcQ77QxcotE) |
| `i2_3` | Isometria Agachamento (Cadeirinha) | Tempo | 3x | 30 SEGS | `mDdLC-yKudY` | [▶️ YouTube](https://www.youtube.com/watch?v=mDdLC-yKudY) |
| `i2_4` | Panturrilha em Pé | Reps | 3x | 18 Reps | `RHJIiWflo_s` | [▶️ YouTube](https://www.youtube.com/watch?v=RHJIiWflo_s) |
| `i2_5` | Elevação de Pélvis (Ponte Glútea) | Reps | 2x | 12 Reps | `OUgsJ8-Vi0E` | [▶️ YouTube](https://www.youtube.com/watch?v=OUgsJ8-Vi0E) |

### 🔴 Avançado

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `i3_1` | Agachamento Búlgaro (Cada perna) | Reps | 4x | 10 Reps | `qHDB5HkOrrs` | [▶️ YouTube](https://www.youtube.com/watch?v=qHDB5HkOrrs) |
| `i3_2` | Agachamento Normal | Reps | 4x | 12 Reps | `FcQ77QxcotE` | [▶️ YouTube](https://www.youtube.com/watch?v=FcQ77QxcotE) |
| `i3_3` | Isometria Agachamento (Cadeirinha) | Tempo | 3x | 45 SEGS | `mDdLC-yKudY` | [▶️ YouTube](https://www.youtube.com/watch?v=mDdLC-yKudY) |
| `i3_4` | Panturrilha em Pé | Reps | 3x | 25 Reps | `RHJIiWflo_s` | [▶️ YouTube](https://www.youtube.com/watch?v=RHJIiWflo_s) |
| `i3_5` | Elevação de Pélvis (Ponte Glútea) | Reps | 3x | 15 Reps | `OUgsJ8-Vi0E` | [▶️ YouTube](https://www.youtube.com/watch?v=OUgsJ8-Vi0E) |

---

## 🏃 CARDIO

### 🟢 Iniciante

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `c1_1` | Marcha Estacionária | Tempo | 3x | 30 SEGS | `L0qGnR2AOdA` | [▶️ YouTube](https://www.youtube.com/watch?v=L0qGnR2AOdA) |
| `c1_2` | Step Jack (Polichinelo sem Salto) | Tempo | 3x | 20 SEGS | `FAIlsFEiQFo` | [▶️ YouTube](https://www.youtube.com/watch?v=FAIlsFEiQFo) |
| `c1_3` | Shadow Boxing (Socos no Ar) | Tempo | 3x | 20 SEGS | `H6gI2v2TTEE` | [▶️ YouTube](https://www.youtube.com/watch?v=H6gI2v2TTEE) |
| `c1_4` | Elevação de Joelhos (Leve) | Tempo | 3x | 20 SEGS | `D5pRKeaLbsM` | [▶️ YouTube](https://www.youtube.com/watch?v=D5pRKeaLbsM) |
| `c1_5` | Toque Calcanhar Alternado | Tempo | 2x | 20 SEGS | `3_8FVitVwxQ` | [▶️ YouTube](https://www.youtube.com/watch?v=3_8FVitVwxQ) |

### 🟡 Intermediário

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `c2_1` | Polichinelo | Tempo | 3x | 30 SEGS | `ov_GegSP7gY` | [▶️ YouTube](https://www.youtube.com/watch?v=ov_GegSP7gY) |
| `c2_2` | Mountain Climbers | Tempo | 3x | 30 SEGS | `bTAnnkjzw88` | [▶️ YouTube](https://www.youtube.com/watch?v=bTAnnkjzw88) |
| `c2_3` | Burpee (sem flexão) | Tempo | 3x | 20 SEGS | `68XOZKsvF5M` | [▶️ YouTube](https://www.youtube.com/watch?v=68XOZKsvF5M) |
| `c2_4` | Corrida Estacionária (High Knees) | Tempo | 3x | 20 SEGS | `GjTALVhkSuw` | [▶️ YouTube](https://www.youtube.com/watch?v=GjTALVhkSuw) |
| `c2_5` | Shadow Boxing (Socos no Ar) | Tempo | 2x | 30 SEGS | `H6gI2v2TTEE` | [▶️ YouTube](https://www.youtube.com/watch?v=H6gI2v2TTEE) |

### 🔴 Avançado

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `c3_1` | Polichinelo | Tempo | 3x | 45 SEGS | `ov_GegSP7gY` | [▶️ YouTube](https://www.youtube.com/watch?v=ov_GegSP7gY) |
| `c3_2` | Mountain Climbers | Tempo | 3x | 45 SEGS | `bTAnnkjzw88` | [▶️ YouTube](https://www.youtube.com/watch?v=bTAnnkjzw88) |
| `c3_3` | Burpee (sem flexão) | Tempo | 3x | 30 SEGS | `68XOZKsvF5M` | [▶️ YouTube](https://www.youtube.com/watch?v=68XOZKsvF5M) |
| `c3_4` | Corrida Estacionária (High Knees) | Tempo | 3x | 30 SEGS | `GjTALVhkSuw` | [▶️ YouTube](https://www.youtube.com/watch?v=GjTALVhkSuw) |
| `c3_5` | Shadow Boxing (Socos no Ar) | Tempo | 3x | 45 SEGS | `H6gI2v2TTEE` | [▶️ YouTube](https://www.youtube.com/watch?v=H6gI2v2TTEE) |
