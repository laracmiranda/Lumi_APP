# 📄 DDR — Lumi

**Documento de Definição de Requisitos**, escrito antes do desenvolvimento e explicado aqui com o que foi construído.

| | |
|---|---|
| **Nome** | Lumi (antes chamado Saber) |
| **Versão do documento** | 1.1 (revisado na Lumi 1.0.0) |
| **Tipo** | Aplicativo desktop pessoal |
| **Plataforma** | Windows |
| **Funcionamento** | Offline; IA opcional (online), com versão local de cada recurso |
| **Estilo visual** | Clean Gamified |
| **Autora** | Lara Corsini |

**Legenda:** ✅ atendido · 🟡 atendido em parte · ➕ além do DDR

---

## 1. Visão geral

A Lumi é um aplicativo para organizar e acompanhar a preparação para concursos públicos. Ela permite cadastrar
concursos e editais, organizar disciplinas e conteúdos, registrar questões erradas, criar flashcards, planejar estudos,
registrar o que foi feito e acompanhar o desempenho.

As funcionalidades principais funcionam **sem internet**. A IA é opcional: só ela e a pesquisa na web dependem de
conexão, e cada recurso de IA tem uma versão local, que funciona sem chave.

> **Por quê:** quem estuda para concurso costuma espalhar o plano entre planilhas, cadernos e aplicativos diferentes.
> A Lumi junta tudo e usa o próprio edital como mapa para o resto.

## 2. Objetivos

- Centralizar informações de diferentes concursos.
- Organizar editais de forma verticalizada.
- Registrar e acompanhar questões erradas.
- Transformar erros em flashcards.
- Planejar estudos e revisões.
- Registrar o desempenho diário.
- Identificar matérias e subtemas que precisam de mais atenção.
- Usar IA para dúvidas, editais e materiais de estudo.

## 3. Diretrizes

- Simplicidade de uso e de implementação.
- Aplicativo instalável, com dados locais e offline como padrão.
- IA disponível só quando houver internet.
- Interface organizada em módulos, **integrados** para evitar cadastros duplicados.
- Compatibilidade prioritária com Windows.

## 4. Arquitetura tecnológica

| Pedido no DDR | Como ficou |
|---|---|
| Electron | Electron, com interface isolada (`contextIsolation`, `sandbox`) e sem Node na interface |
| React | React 19 + TypeScript |
| Bootstrap | Bootstrap 5 + ícones, com tema próprio azul, dourado e roxo, relevo neumórfico e quatro temas |
| SQLite | SQLite local, com migrações versionadas |
| Node.js | Processo principal do Electron (arquivos, banco, PDF, notificações) |
| API de IA | Google Gemini, opcional, com a chave de cada pessoa |
| Geração de PDF | O próprio Electron imprime o material em PDF, sem biblioteca extra |

Sem banco remoto, login ou sincronização em nuvem. A chave da IA fica **criptografada pelo Windows** e nunca chega à
interface. O código segue uma arquitetura em camadas: regras de negócio puras, casos de uso e infraestrutura separados.

---

## 5. Requisitos funcionais

### RF01 — Dashboard ✅

**Pedido:** percentual do edital por concurso, foco de estudo, percentuais de erro e acerto, questões resolvidas, horas
por dia e por semana, próximas revisões e resumo de desempenho. O foco não pode se basear em amostras pequenas.

**Como ficou:**
- Progresso de cada edital, horas por dia (14 dias) e por semana (8 semanas, com a meta), questões e acerto geral.
- **Onde focar:** temas com maior percentual de erro, só a partir de 10 questões corrigidas. Abaixo disso, aparecem
  em "Poucas questões ainda", sem virar recomendação.
- **Barra do dia** ➕: estudo, revisões de flashcards e agenda de hoje em anéis que ficam dourados ao completar.
- Filtro por concurso e "Ver dados" em tabela em cada gráfico.
- 🟡 O acerto aparece no geral e por tema (no foco), não em uma tabela por disciplina. As revisões programadas aparecem
  no Cronograma e nos lembretes, e a barra do dia mostra as revisões de flashcards de hoje.

### RF02 — Caderno de erros ✅

**Pedido:** questões com concurso, disciplina, tema, subtema, enunciado, alternativas, resposta, explicação, motivo do
erro, observações e status; editar, excluir, pesquisar e filtrar; botão para gerar flashcards com IA.

**Como ficou:**
- Três formatos: múltipla escolha, certo/errado e aberta.
- Os motivos (falta de teoria, desatenção, interpretação, confusão de conceitos, chute, esquecimento, outros) e os status
  (pendente, em aprendizagem, aprendida) são os do DDR.
- Árvore disciplina → tema → subtema com contagem, busca e filtros.
- **Gerar flashcards** direto na questão (por modelo, sem IA, ou pela IA com chave), com conferência antes de salvar.
- Marcar como aprendida comemora a conquista ➕.

### RF03 — Flashcards ✅

**Pedido:** cartões manuais e gerados por IA, ligados à questão de origem, revelar a resposta, marcar dificuldade e
aprendizagem, ativos e arquivados. Questão aprendida arquiva os cartões automáticos (sem apagar), e voltar a pendente
reativa.

**Como ficou:**
- Revisão com **FSRS**, um algoritmo moderno de repetição espaçada: cada resposta (Errei, Difícil, Bom, Fácil) define
  quando o cartão volta. Atalhos de teclado, limite de cartões novos por dia e retenção configurável.
- As regras de arquivamento são exatamente as do DDR: a questão aprendida arquiva só os cartões da IA, voltar a
  pendente reativa só esses, e os manuais são independentes, a não ser que sejam ligados a uma questão.
- "Dominado" tira o cartão da revisão; reativar devolve, mantendo o histórico.

### RF04 — Concursos e editais ✅

**Pedido:** cadastro manual (nome, órgão, banca, cargo, data da prova, conteúdos), importação de edital em PDF por IA
com escolha do cargo, conferência antes de salvar, edição e status de aprendizagem em cada nível.

**Como ficou:**
- O texto do PDF é extraído **no computador**; com a IA, só o necessário vai para ela.
- **Sem IA** ➕ (ou se ela falhar), o app lê o edital no próprio computador, pelos padrões do texto.
- Os cargos são listados, você escolhe um e confere a estrutura antes de salvar.
- **Prioridade pela banca** ➕ (P1 a P4): com a IA, a LumIA sugere quais temas a banca mais cobra; sem ela, você
  marca tema a tema. Filtros por situação e por prioridade.
- Status (não iniciado, em estudo, estudado, revisado, dominado) em disciplinas, temas e subtemas. Os temas e as
  disciplinas mostram o menor status entre os filhos, e marcar um nível aplica aos de baixo (com confirmação para
  rebaixar).
- Um **catálogo único** de conteúdos: um subtema comum a dois editais é um só registro e conta para os dois.

### RF05 — Comparador de editais ✅

**Pedido:** comparar dois concursos, com conteúdos em comum e exclusivos, quantidade compartilhada e
`compatibilidade = em comum / únicos dos dois × 100`, offline, permitindo confirmar correspondências com nomes
diferentes.

**Como ficou:** tudo calculado no computador.
- O mesmo conteúdo com nomes diferentes vira par **automaticamente** quando os nomes têm as mesmas palavras ou um cobre
  o outro (um tema longo de um edital que lista itens que o outro edital separa). Os parecidos viram sugestões, e você
  confirma ou rejeita; a decisão vale para todas as comparações seguintes.
- Disciplinas equivalentes dos dois editais aparecem juntas.
- ➕ A compatibilidade passou a ser `itens dos dois editais que estão em comum / todos os itens dos dois × 100`, em vez
  da fórmula original, para não depender de um edital juntar conteúdos num item longo e o outro separar.

### RF06 — Cronograma ✅

**Pedido:** atividades com conteúdo do edital, data, horário/duração, importância e status; visões semanal e mensal;
revisões com intervalos configuráveis e notificações locais.

**Como ficou:**
- Atividades com tipo (estudo, revisão, questões, simulado, redação), repetição semanal e adiamento.
- Concluir um estudo cria revisões em **1, 7 e 30 dias** (intervalos configuráveis).
- Notificações do Windows: resumo do dia e revisões atrasadas, com o app na bandeja.
- **Cronograma automático** ➕: você informa o tempo por dia, quantas matérias quer estudar e em quais dias (no
  Cronograma ou pedindo à LumIA), e o app distribui as matérias pela prioridade da banca, pelo que falta estudar e pelos
  erros do caderno, já agendando as revisões R1, R2 e R3. O cálculo é feito no computador, sem IA, e tudo é mostrado
  como prévia antes de salvar.

### RF07 — Diário de estudos ✅

**Pedido:** data, concurso, conteúdo do edital, tempo, questões, acertos, erros, observações e dificuldades, alimentando
o Dashboard.

**Como ficou:** os registros alimentam todas as métricas do Dashboard. Concluir uma atividade do cronograma abre o
registro já preenchido; registrar erros oferece levar as questões para o caderno. **Cronômetro** ➕ que continua mesmo
fechando o app.

### RF08 — Assistente de IA (LumIA) ✅

**Pedido:** conversar e tirar dúvidas, explicar, pesquisar na internet, resumir, gerar questões comentadas e flashcards,
importar editais e criar materiais em PDF salvos localmente e exportáveis. Priorizar as fontes fornecidas e não
apresentar informação não verificada como fato.

**Como ficou:**
- **Mentora direta e encorajadora**, que consulta seus dados (edital, erros, flashcards, agenda, diário) só quando a
  pergunta precisa.
- **Modo local** ➕: sem chave, a LumIA responde com os seus dados (perguntas prontas e texto livre), monta cronogramas e
  materiais com o seu conteúdo. Com a chave gratuita do Gemini, ganha conversa livre e explicações; se a IA falhar, o
  app entrega a versão local e diz o motivo.
- **Biblioteca de documentos:** seus PDFs (apostilas, leis) ficam pesquisáveis no computador, e as respostas citam
  documento e página.
- **Materiais em PDF:** com a IA, teoria, pontos-chave, pegadinhas da banca, seus erros, flashcards e questões com
  gabarito comentado; sem ela, o tema, seus erros, flashcards e trechos das suas apostilas. Ficam salvos no computador,
  abrem offline e podem ser exportados.
- **Pesquisa na web:** sem chave, na Wikipédia e na legislação federal (só o texto da busca sai do computador); com a
  chave opcional e gratuita da Tavily, a pesquisa fica mais ampla.
- Regras contra invenção: citar fontes, dizer quando não tem certeza, conferir cada gabarito e avisar que questões
  geradas podem conter erros.

### RF09 — Backup e exportação 🟡

**Pedido:** criar e restaurar backup, exportar materiais e exportar registros em CSV/PDF quando aplicável.

**Como ficou:**
- **Backup automático** diário (guarda os 3 últimos) e "Exportar backup…" manual, com banco e materiais. Por segurança,
  as chaves de API não vão no backup. Configurações mostra o espaço usado e apaga os antigos.
- **Restauração** com conferência do arquivo e um backup "antes de restaurar" para poder desfazer.
- Materiais em PDF exportáveis para a pasta escolhida.
- 🟡 A exportação de registros em CSV ainda não foi feita.

---

## 6. Requisitos não funcionais ✅

| Requisito | Como foi atendido |
|---|---|
| Funcionar sem internet, exceto a IA | Todas as telas abrem e gravam offline; o menu avisa quando está offline |
| Dados em SQLite local | Banco em `%APPDATA%\Lumi` |
| Mensagens claras quando precisa de internet | Erros da IA traduzidos (sem internet, limite de cota, modelo indisponível) |
| Recursos locais disponíveis sem a IA | A IA é opcional e nunca bloqueia o resto; cada recurso de IA tem versão local |
| Interface simples e responsiva | Layout que se adapta à janela, quatro temas (claro e escuro) e contraste conferido |
| Proteção do banco e das credenciais | Chave criptografada pelo Windows, interface isolada, auditoria de segurança |
| `contextIsolation` e sem `nodeIntegration` | Atendido, além de `sandbox`, permissões do navegador bloqueadas e app protegido contra modificação |
| Instalador para Windows | Instalador próprio, sem precisar de administrador |
| Backup e restauração | Ver RF09 |

## 7. Estrutura de dados ✅

As entidades previstas (Contest, Subject, Topic, Subtopic, Syllabus, ErrorQuestion, Flashcard, StudySchedule,
StudyRevision, StudyDiary, AIConversation, AIMessage, GeneratedMaterial) foram criadas com identificadores únicos e
relacionamentos consistentes. Vieram depois, sem mudar o que já existia: status por concurso, revisões de flashcards,
documentos com busca e correspondências do comparador.

## 8. Identidade visual e experiência ✅

**Pedido:** dashboard de produtividade com gamificação leve, menu lateral fixo, cards, gráficos fáceis de ler,
animações discretas e modo claro/escuro, **sem ranking, competição, pontos ou medalhas**.

**Como ficou:**
- Paleta **azul** (principal), **dourado** (conquistas) e **roxo** (LumIA), a identidade da Lumi.
- Barras e anéis de progresso, **sequência de dias** com chama que cresce e marcos (3, 7, 14, 30, 60 e 100 dias),
  **meta semanal**, **nível de domínio** por disciplina e **marcos do edital** (25%, 50%, 75% e 100%).
- Celebrações curtas ao concluir algo importante e confirmações em janelas do próprio app.
- Nenhum ranking, ponto ou medalha, como pede o DDR.

## 9. Regras de negócio ✅

1. Um concurso tem várias disciplinas, e cada disciplina tem temas e subtemas.
2. A questão do caderno se liga a uma disciplina e, se quiser, a um tema e subtema.
3. Uma questão pode originar vários flashcards, e os automáticos guardam a origem.
4. Questão aprendida arquiva os flashcards automáticos.
5. Cronograma e diário usam os conteúdos do edital.
6. O Dashboard junta cronograma, diário, edital, caderno e flashcards.
7. A comparação de editais é local.
8. A IA é opcional e exige internet; os recursos locais e os materiais salvos continuam acessíveis offline.

## 10. Critérios de aceitação ✅

Todos foram conferidos num teste completo, simulando o uso real, antes da versão 1.0: instalação no Windows, módulos
offline, dados persistidos, cadastro e importação de editais, caderno de erros, flashcards da IA e arquivamento,
cronograma e notificações, diário alimentando as métricas, cálculos do Dashboard, comparador, LumIA com PDFs e
backup com restauração.

## 11. Etapas de desenvolvimento

Cada etapa foi feita em sequência, com testes automatizados e revisão antes de seguir.

| # | Etapa | Status |
|---|---|---|
| 1 | Configuração do Electron e React | ✅ |
| 2 | Estrutura do projeto | ✅ |
| 3 | SQLite | ✅ |
| 4 | Interface principal | ✅ |
| 5 | Concursos e editais (manual e por IA) | ✅ |
| 6 | Caderno de erros | ✅ |
| 7 | IA para gerar flashcards | ✅ |
| 8 | Flashcards (FSRS) | ✅ |
| 9 | Cronograma e notificações | ✅ |
| 10 | Diário de estudos | ✅ |
| 11 | Dashboard | ✅ |
| 12 | Comparador de editais | ✅ |
| 13 | Assistente de IA completo | ✅ |
| 14 | Materiais em PDF | ✅ |
| 15 | Backup, testes offline e instalador | ✅ |

**Depois do DDR** ➕: visual gamificado com a paleta da Lumi, auditoria de segurança, cronograma automático, modo local
sem chave para todos os recursos de IA, importação de edital sem IA, pesquisa na web sem chave, comparador que
reconhece nomes diferentes, envio de feedback, aviso de versão nova e site de apresentação.

---

> **Diretriz final do DDR:** priorizar simplicidade, funcionamento offline, integração entre os módulos e facilidade de
> manutenção. Toda funcionalidade deve ter uma finalidade clara dentro da preparação para concursos.
