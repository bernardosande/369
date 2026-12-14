# 🏋️ Registro Geral de Treinos e Vídeos - Calistenia 369

Este documento atua como registro centralizado para visualizar, auditar e administrar todos os treinos, exercícios e vídeos do aplicativo **Calistenia 369**.

---

## 📌 Como editar manualmente os vídeos no app sem gastar tokens de IA:

1. Abra o arquivo **`data/workouts.json`** no seu editor de texto (ex: VS Code).
2. Localize o exercício pelo **ID** (ex: `"s2_3"`) ou pelo **Nome** (ex: `"Prancha Alta"`).
3. Altere o valor de `"videoId"` para o código do novo vídeo do YouTube em formato **horizontal (16:9)**.
   - **Exemplo**: Se o link do novo vídeo for `https://www.youtube.com/watch?v=v9LABVJ4MVA`, o código que você deve colar no `"videoId"` é **`v9LABVJ4MVA`**.
4. Salve o arquivo! As alterações entrarão em vigor **imediatamente** no aplicativo.

> 💡 **Dica**: Você pode auditar visualmente os vídeos diretamente dentro do aplicativo acessando a página **"📋 Catálogo & Vídeos" (`/catalogo`)** no topo do painel.

---

## 🎯 Estrutura de Níveis

O app possui 3 focos de treino (**Superiores**, **Inferiores**, **Cardio**) que se alternam ciclicamente a cada dia. Para cada foco, existem 3 níveis de intensidade:

O painel e o catálogo calculam o tempo estimado com base nos exercícios e descansos de cada sessão. Séries por repetição entram na estimativa com 45 segundos por série.

O treino principal roda em circuito. Cada volta passa uma vez por todos os exercícios, e as voltas se repetem até completar as séries de cada exercício. Quem tem menos séries sai das últimas voltas.

| Nível | Emoji | Descanso entre exercícios | Descanso entre voltas |
|---|---|---|---|
| **Iniciante** | 🟢 | 20 s | 45 s |
| **Intermediário** | 🟡 | 15 s | 30 s |
| **Avançado** | 🔴 | 10 s | 30 s |

---

## 🏋️ SUPERIORES

### 🟢 Iniciante

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `s1_1` | Flexão na Parede | Reps | 3x | 10 Reps | `a6YHbXD2XlU` | [▶️ YouTube](https://www.youtube.com/watch?v=a6YHbXD2XlU) |
| `s1_2` | Flexão Inclinada (Mesa/Banco) | Reps | 3x | 6 Reps | `4dF1DOWzf20` | [▶️ YouTube](https://www.youtube.com/watch?v=4dF1DOWzf20) |
| `s1_3` | Prancha com Joelhos | Tempo | 3x | 20 SEGS | `ynUw0YsrmUo` | [▶️ YouTube](https://www.youtube.com/watch?v=ynUw0YsrmUo) |
| `s1_4` | Prancha na Parede | Tempo | 3x | 20 SEGS | `v9LABVJ4MVA` | [▶️ YouTube](https://www.youtube.com/watch?v=v9LABVJ4MVA) |
| `s1_5` | Retração Escapular em Pé | Reps | 2x | 10 Reps | `JObYtU7Y7ag` | [▶️ YouTube](https://www.youtube.com/watch?v=JObYtU7Y7ag) |
| `s1_6` | Elevação Lateral de Braços | Tempo | 2x | 15 SEGS | `FeJP4E4Z_nY` | [▶️ YouTube](https://www.youtube.com/watch?v=FeJP4E4Z_nY) |

### 🟡 Intermediário

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `s2_1` | Flexão | Reps | 3x | 6 reps | `edxiJ-s1GA0` | [▶️ YouTube](https://www.youtube.com/watch?v=edxiJ-s1GA0) |
| `s2_2` | Flexão Joelho | Reps | 3x | 8 reps | `CMMIgELFtiI` | [▶️ YouTube](https://www.youtube.com/watch?v=CMMIgELFtiI) |
| `s2_3` | Prancha Alta | Tempo | 3x | 30 SEGS | `v9LABVJ4MVA` | [▶️ YouTube](https://www.youtube.com/watch?v=v9LABVJ4MVA) |
| `s2_4` | Prancha Baixa | Tempo | 3x | 30 SEGS | `ynUw0YsrmUo` | [▶️ YouTube](https://www.youtube.com/watch?v=ynUw0YsrmUo) |
| `s2_5` | Prancha Lateral (E) | Tempo | 2x | 20 SEGS | `_rdfj379B48` | [▶️ YouTube](https://www.youtube.com/watch?v=_rdfj379B48) |
| `s2_6` | Prancha Lateral (D) | Tempo | 2x | 20 SEGS | `_rdfj379B48` | [▶️ YouTube](https://www.youtube.com/watch?v=_rdfj379B48) |

### 🔴 Avançado

| ID | Exercício | Tipo | Séries | Meta / Tempo | ID do Vídeo | Link Direto |
|---|---|---|---|---|---|---|
| `s3_1` | Flexão | Reps | 4x | 10 reps | `edxiJ-s1GA0` | [▶️ YouTube](https://www.youtube.com/watch?v=edxiJ-s1GA0) |
| `s3_2` | Flexão Joelho | Reps | 4x | 12 reps | `CMMIgELFtiI` | [▶️ YouTube](https://www.youtube.com/watch?v=CMMIgELFtiI) |
| `s3_3` | Prancha Alta | Tempo | 2x | 60 SEGS | `v9LABVJ4MVA` | [▶️ YouTube](https://www.youtube.com/watch?v=v9LABVJ4MVA) |
| `s3_4` | Prancha Baixa | Tempo | 2x | 60 SEGS | `ynUw0YsrmUo` | [▶️ YouTube](https://www.youtube.com/watch?v=ynUw0YsrmUo) |
| `s3_5` | Prancha Lateral (E) | Tempo | 3x | 30 SEGS | `_rdfj379B48` | [▶️ YouTube](https://www.youtube.com/watch?v=_rdfj379B48) |
| `s3_6` | Prancha Lateral (D) | Tempo | 3x | 30 SEGS | `_rdfj379B48` | [▶️ YouTube](https://www.youtube.com/watch?v=_rdfj379B48) |
