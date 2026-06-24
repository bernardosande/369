# 369 — Área do Aluno

Aplicação Next.js 15 para gestão de alunos da consultoria 369.

---

## 🚀 Como rodar

### 1. Pré-requisitos
- Node.js LTS instalado (https://nodejs.org)
- PowerShell com scripts habilitados:
  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned -Force
  ```

### 2. Instalar dependências
Abra o **PowerShell ou CMD como Administrador** dentro desta pasta:
```bash
cd C:\Users\Gilma\.gemini\antigravity\scratch\blauzengang-app
npm install
```

### 3. Configurar Supabase
Execute o arquivo `supabase-setup.sql` no **SQL Editor** do painel Supabase:
- Acesse: https://supabase.com/dashboard/project/iruoybakyqskxwuikdpy/sql

### 4. Rodar em desenvolvimento
```bash
npm run dev
```
Acesse: http://localhost:3000

---

## 📁 Estrutura do projeto

```
app/
├── login/page.tsx          → Tela de login/cadastro
├── onboarding/page.tsx     → Formulário multi-step (4 etapas)
├── dashboard/
│   ├── page.tsx            → Server Component (busca dados)
│   └── DashboardClient.tsx → UI do dashboard com cards
lib/
├── supabase/client.ts      → Client Supabase (browser)
└── supabase/server.ts      → Server Supabase (SSR / cookies)
middleware.ts               → Proteção de rotas
```

---

## 🗄️ Banco de dados

| Tabela | Descrição |
|---|---|
| `profiles` | Dados do aluno (plano, serviço, status) |
| `onboarding_data` | Medidas, rotina e fotos enviadas |
| `deliverables` | PDFs e planos enviados pelo Lucas |

---

## 👤 Tornar Lucas Nasco admin

Após fazer login com o e-mail do Lucas, rode no SQL Editor:
```sql
UPDATE profiles SET is_admin = true WHERE id = '<UUID_DO_LUCAS>';
```

---

## 🔑 Variáveis de ambiente (.env.local)

```env
NEXT_PUBLIC_SUPABASE_URL=https://iruoybakyqskxwuikdpy.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_G2RuStUC0o-qdSiNWIdK1A_n129dUec
```
