-- ============================================================
-- 369 — SQL de Setup do Supabase (App Calistenia 3-6-9)
-- Cole no SQL Editor do painel Supabase (supabase.com/dashboard)
-- Para um banco existente, aplique apenas as migrações em supabase/migrations.
-- Para um banco novo, execute este arquivo e depois aplique essas migrações.
-- ============================================================

-- ─── 1. Tabela cali_profiles (complementa auth.users) ─────────
CREATE TABLE IF NOT EXISTS public.cali_profiles (
  id                  uuid REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name           text,
  current_day_index   integer DEFAULT 1,
  created_at          timestamptz DEFAULT now()
);

-- ─── 2. Tabela cali_workout_logs (Histórico de treinos) ────────
CREATE TABLE IF NOT EXISTS public.cali_workout_logs (
  id            uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_id    uuid REFERENCES public.cali_profiles(id) ON DELETE CASCADE,
  day_index     integer NOT NULL,
  completed_at  timestamptz DEFAULT now()
);

-- ─── 3. Row Level Security (RLS) ─────────────────────────

-- cali_profiles: usuário vê e atualiza apenas o próprio perfil
ALTER TABLE public.cali_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Usuário vê próprio perfil"
  ON public.cali_profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Usuário atualiza próprio perfil"
  ON public.cali_profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Usuário insere próprio perfil"
  ON public.cali_profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- cali_workout_logs: usuário gerencia apenas os próprios logs
ALTER TABLE public.cali_workout_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Usuário vê próprios logs"
  ON public.cali_workout_logs FOR SELECT
  USING (auth.uid() = profile_id);

CREATE POLICY "Usuário insere próprios logs"
  ON public.cali_workout_logs FOR INSERT
  WITH CHECK (auth.uid() = profile_id);

-- ─── 4. Trigger: cria perfil automático após cadastro ─────
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.cali_profiles (id)
  VALUES (NEW.id)
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Se a trigger já existir do app anterior, precisa dar DROP antes
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ─── FIM DO SCRIPT ────────────────────────────────────────
GRANT ALL ON TABLE public.cali_profiles TO authenticated, service_role;
GRANT ALL ON TABLE public.cali_workout_logs TO authenticated, service_role;
