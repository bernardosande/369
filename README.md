# Calistenia 369

Área do aluno para sessões guiadas de calistenia. O painel inclui níveis de treino, vídeo, cronômetro, avisos de voz e registro de frequência.

## Rodar localmente

1. Instale as dependências com `npm ci`.
2. Configure `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` em `.env.local` usando os valores do projeto Supabase.
3. Em um banco novo, execute [supabase-setup.sql](supabase-setup.sql) no SQL Editor. Depois execute a [migração de conclusão](supabase/migrations/202612070001_complete_workout.sql).
4. Rode `npm run dev` e abra [o app local](http://localhost:3000).

## Atualizar um ambiente existente

Aplique somente a [migração de conclusão](supabase/migrations/202612070001_complete_workout.sql) antes de publicar esta versão do app. Ela preserva os dados atuais e cria a operação que registra a conclusão e avança o ciclo em uma transação. Se o app perder a resposta, repetir o envio do mesmo dia devolve a conclusão já registrada.

## Demonstração do piloto

A prancha lateral no antebraço dos níveis intermediário e avançado aceita o recorte `prancha-lateral.mp4` de Fernando Cantarelli. Hospede uma cópia autorizada e informe a URL da pasta em `NEXT_PUBLIC_369_DEMO_BASE_URL` antes de compilar. Por exemplo, com o vídeo disponível em `https://midia.exemplo.com/cademi/prancha-lateral.mp4`, use `https://midia.exemplo.com/cademi`.

O player abre o vídeo cadastrado no YouTube quando a configuração está ausente ou o recorte falha. O treino continua guiado com seus intervalos e avisos de voz.
