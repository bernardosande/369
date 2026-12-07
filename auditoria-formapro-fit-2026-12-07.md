# Forma Pro e Calistenia 369

**Análise de lançamento · 7 de dezembro de 2026**

Há mais diferenças na proposta de produto do que semelhanças. Os dois ajudam a escolher o treino do dia, consultar exercícios e acompanhar a frequência. O Forma Pro monta uma ficha de musculação e registra o desempenho por série. O 369 conduz uma sessão de calistenia do aquecimento ao encerramento. Quem treina com o peso do corpo em casa é o público em que a disputa é mais direta.

| O que o aluno faz | Forma Pro | Calistenia 369 |
| --- | --- | --- |
| Começar | Passa por seis etapas opcionais e pode gerar um plano sem cadastro | Cria uma conta, informa como quer ser chamado e escolhe um nível no painel |
| Escolher o treino | Informa objetivo, experiência, equipamentos, dias e minutos disponíveis | Segue um ciclo de superiores, inferiores e cardio, cada um com três níveis |
| Executar | Consulta a técnica, pode substituir movimentos e registra carga, repetições e esforço por série | Segue vídeo, voz e cronômetro, com séries e intervalos em sequência |
| Acompanhar a evolução | Consulta volume, força estimada, recordes, medidas e frequência | Consulta presença, sequência de dias e um cartão compartilhável de progresso |

## Forma Pro

1. **Garantir um treino executável em cada dia do programa.** No celular, escolhi só peso corporal, duas sessões semanais de 15 minutos. O dia A trouxe agachamento corporal e flexão. O dia B abriu com cronômetro e botão de finalizar, sem exercício. Antes de entregar um plano, validar todos os dias gerados. Quando faltar uma alternativa compatível, orientar o aluno ainda na configuração.
2. **Contabilizar apenas sessões que o aluno confirma ter feito.** Em outro perfil de teste, finalizei com zero séries. O aplicativo somou um treino, iniciou uma sequência e avançou para o dia seguinte. O registro continuou lá após recarregar. Ao sair com a ficha vazia, oferecer descartar ou confirmar manualmente o que foi feito.
3. **Explicitar a suposição de equipamento na entrada rápida.** Ao avançar com os padrões, o perfil mostrou zero equipamentos e a sessão incluiu supino e remada com barra. Uma escolha entre academia equipada, casa com acessórios e só peso corporal resolveria a ambiguidade antes de gerar a ficha.

O painel põe o treino do dia e o botão de iniciar em destaque. A biblioteca informa 44 exercícios e a ficha reúne técnica, carga e esforço no momento de registrar a série. Eu manteria essas escolhas e testaria o ciclo completo de cada programa antes de ampliar a divulgação. O percurso público observado permite experimentar a ferramenta. A cobrança e o modelo de receita ficaram fora do teste. [Forma Pro](https://formapro-fit.netlify.app/#/)

## Calistenia 369

1. **Salvar o treino antes de comemorar.** O painel anuncia sucesso e abre o cartão de compartilhamento antes de gravar. O botão seguinte registra a sessão e avança o dia em duas operações que ignoram os erros retornados. Gravar uma única vez, confirmar o resultado e permitir tentar novamente se a conexão cair. Preservar também a etapa em andamento ao recarregar no celular. [Conclusão no painel](app/dashboard/DashboardClient.tsx)
2. **Dar ao iniciante uma primeira sessão coerente.** O painel abre no intermediário. No primeiro treino de superiores, o nível iniciante anuncia 15 minutos e a sequência soma 21 pela estimativa do próprio painel. Há exercícios por repetição com alvos como “6 RPE” e “12 RPE”. Orientar a escolha inicial e conferir duração, unidade e demonstração das nove combinações. [Painel](app/dashboard/DashboardClient.tsx) · [Dados dos treinos](data/workouts.json)
3. **Mostrar o método na primeira semana.** O acervo local da Cademi reúne 66 movimentos e variantes com referências às demonstrações de Fernando Cantarelli. O player atual usa vídeos do YouTube. Minha proposta para o piloto é escolher demonstrações do acervo com uso autorizado e ligá-las aos exercícios da primeira semana. O resultado a observar é se o aluno reconhece o movimento e volta sozinho para a próxima sessão. [Acervo da Cademi](<Catalogo Cademi/Catalogo de treinos.html>) · [Player atual](components/YouTubeEmbed.tsx)

**Decisão de lançamento.** Eu abriria um piloto fechado do 369 após acertar a gravação e revisar as primeiras sessões. Acompanharia quantos alunos começam, concluem e voltam para o segundo treino. Para o Forma Pro, a condição para divulgação ampla seria cada perfil oferecido gerar um ciclo inteiro utilizável e o histórico refletir o que foi feito.

**Alcance.** No Forma Pro, percorri a entrada, o painel, a biblioteca, o treino, o progresso e o perfil em sessões isoladas. No 369, revisei a implementação local, o acervo e executei o cálculo de duração nas nove combinações. A experiência de uma conta do 369 em produção ficou sem validação.
