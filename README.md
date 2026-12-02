# <img width="32" height="32" alt="Logo da Lumi" src="./assets/favicon-64.png" /> Lumi

<p align="left">

![Electron](https://img.shields.io/badge/Electron-Desktop-15203b.svg)
![React](https://img.shields.io/badge/React-19-15203b.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-15203b.svg)
![SQLite](https://img.shields.io/badge/SQLite-Offline-15203b.svg)
![Gemini](https://img.shields.io/badge/IA-Google%20Gemini%20(opcional)-15203b.svg)
![Claude](https://img.shields.io/badge/Claude-%20Opus%205.5-15203b.svg)
![Status](https://img.shields.io/badge/Status-v1.0.0-c99a3a.svg)

Aplicativo desktop para Windows que organiza a preparação para concursos públicos: edital verticalizado, caderno de erros,
flashcards com repetição espaçada, cronograma com revisões, diário de estudos, dashboard e a **LumIA**, uma mentora de
estudos que funciona até sem chave de IA. Tudo fica no seu computador, funciona offline e não pede cadastro.

🌟 Conheça e baixe: [Lumi](https://laracmiranda.github.io/lumi-app/) </br>
📄 Entenda o projeto: [DDR — Documento de Definição de Requisitos](./DDR.md)

---

## 📸 Preview

### Dashboard
<img src="./assets/dashboard-dark.webp" alt="Dashboard da Lumi" width="640"/>

### Cronograma automático
<img src="./assets/cronograma-dark.webp" alt="Cronograma semanal com estudos e revisões" width="640"/>

### Edital verticalizado
<img src="./assets/editais-dark.webp" alt="Edital verticalizado com prioridade pela banca" width="640"/>

---

## ✨ Funcionalidades

### 📊 Dashboard

* **Barra do dia**: estudo, revisões e agenda de hoje em anéis que ficam dourados ao completar
* Horas na semana com anel da meta semanal
* Sequência de dias estudados, com chama que cresce e marcos de 3 a 100 dias
* Questões resolvidas e percentual geral de acerto
* Gráficos de horas por dia (14 dias) e por semana (8 semanas), com a meta e "Ver dados" em tabela
* **Onde focar**: temas com maior percentual de erro, só com amostra suficiente de questões
* Progresso de cada edital e filtro por concurso

### 📚 Concursos e editais

* Cadastro manual de concursos (órgão, banca, cargo e data da prova)
* **Importação do edital em PDF**, com ou sem IA: escolha do cargo e conferência da estrutura antes de salvar
* Edital verticalizado: disciplina → tema → subtema
* Status de aprendizagem em cada nível: não iniciado, em estudo, estudado, revisado e dominado
* Marcar uma disciplina ou tema aplica o status aos conteúdos de dentro, com confirmação antes de rebaixar
* Prioridade **P1–P4** dos temas pela recorrência na banca
* Busca, filtros por situação e prioridade e edição da estrutura
* Nível de domínio por disciplina e celebração nos marcos de 25%, 50%, 75% e 100% do edital

### 📕 Caderno de erros

* Questões de múltipla escolha, certo/errado e abertas
* Motivo do erro, explicação, origem e observações
* Status: pendente, em aprendizagem e aprendida
* Organização por disciplina → tema → subtema, com busca e filtros
* **Gerar flashcards** a partir da questão (por modelo, sem IA, ou pela IA com chave)
* Marcar como aprendida arquiva os flashcards gerados daquela questão

### 🃏 Flashcards

* Cartões criados à mão ou a partir das questões, ligados à questão de origem
* **Repetição espaçada (FSRS)**: Errei, Difícil, Bom e Fácil definem quando o cartão volta
* Sessão de revisão com atalhos de teclado
* Limite de cartões novos por dia e retenção configurável
* Cartões ativos, dominados e arquivados, com filtros por disciplina

### 📅 Cronograma

* Visões semanal e mensal
* Atividades de estudo, revisão, questões, simulado e redação, com horário, duração e importância
* Repetição semanal e adiamento de atividades
* Concluir um estudo agenda revisões em **1, 7 e 30 dias**
* Lembretes do Windows: resumo do dia e revisões atrasadas
* **Cronograma automático**: informe o tempo por dia, quantas matérias e em quais dias; os conteúdos entram pela prioridade da banca, as revisões R1, R2 e R3 já ficam agendadas e você vê a prévia antes de salvar

### ✍️ Diário de estudos

* Registro de tempo, questões, acertos, erros, anotações e dificuldades
* Conteúdo escolhido a partir do edital
* Cronômetro que aparece no menu e continua mesmo fechando o app
* Registro já preenchido ao concluir uma atividade do cronograma
* Registrar erros oferece levar as questões para o caderno de erros

### 🔀 Comparador

* Compara dois editais: conteúdos em comum e exclusivos de cada um
* Percentual de compatibilidade geral e por disciplina
* Reconhece o mesmo conteúdo escrito de formas diferentes e sugere os parecidos, para confirmar ou rejeitar

### ✨ LumIA

* **Conversas**: uma mentora que consulta seu edital, erros, flashcards, agenda e diário para responder
* **Sem chave, já funciona** (modo local): perguntas prontas e respostas com os seus dados; com a chave gratuita do Gemini, conversa livre e explicações
* Monta o cronograma pelo chat (você revisa antes de salvar)
* **Documentos**: seus PDFs ficam pesquisáveis no computador, com respostas que citam a página
* **Materiais**: monta material de estudo em PDF com o tema, seus erros e flashcards; com a IA, também teoria, pegadinhas da banca e questões com gabarito comentado
* Pesquisa na web sem chave (Wikipédia e legislação federal) ou com Tavily (opcional)

### ⚙️ Configurações

* Quatro temas (claro e escuro em dois pares de cores), seguindo o Windows se quiser
* Chave da IA (opcional) criptografada pelo Windows
* Meta semanal, intervalos de revisão, lembretes e flashcards
* **Backup** automático diário (os 3 últimos ficam), exportação, restauração e limpeza dos antigos
* Aviso de versão nova (o app não se atualiza sozinho) e envio de feedback

---

## 🛠️ Tecnologias

* **Electron** — Aplicativo desktop para Windows
* **React + TypeScript** — Interface
* **Bootstrap** — Componentes e estilo
* **SQLite** — Banco de dados local
* **FSRS** — Algoritmo de repetição espaçada dos flashcards
* **Google Gemini** — IA opcional da LumIA (com a chave de cada pessoa)
* **Chart.js** — Gráficos do dashboard

---

## 🧠 Sobre o Projeto

A Lumi nasceu da necessidade de juntar, num só lugar, tudo o que a preparação para concurso exige: o edital como mapa,
os erros como guia e a revisão no tempo certo.

Foi desenvolvida com foco em:

* Funcionamento offline, sem cadastro e com dados locais
* Integração entre os módulos (o edital alimenta cronograma, diário, caderno e dashboard)
* Arquitetura limpa (regras de negócio separadas de banco, interface e IA)
* Segurança (interface isolada, chave criptografada pelo Windows, app protegido contra modificação)
* Gamificação discreta, que motiva sem pressionar

Todo o desenvolvimento seguiu o [DDR](./DDR.md), etapa por etapa.

---

## 📦 Instalação

1. Baixe o `Lumi-Setup-x.y.z.exe` na [página de versões](https://github.com/laracmiranda/lumi-app/releases/latest)
2. Confira o arquivo no PowerShell e compare com o SHA-256 mostrado ao lado do arquivo na página da versão

```powershell
Get-FileHash .\Lumi-Setup-x.y.z.exe
```

3. Abra o instalador e aceite a licença
4. Como o instalador ainda não tem assinatura digital, o Windows pode mostrar *"O Windows protegeu o computador"*:
   clique em **Mais informações → Executar assim mesmo**

> A IA é opcional: para ligá-la, crie uma chave gratuita no [Google AI Studio](https://aistudio.google.com/apikey) e cole em
> **Configurações**. Ela fica criptografada no seu computador.

---

## 🔒 Privacidade

* Os dados ficam em `%APPDATA%\Lumi`, no seu computador; não há conta nem servidor
* A internet só é usada pela IA com chave (o texto necessário vai ao Google) e pela pesquisa na web (só o texto da busca)
* O app consulta a página de versões do GitHub uma vez por dia para avisar sobre versões novas (pode ser desligado)

---

## 📃 Licença

Copyright (c) 2026 Lara Corsini

Projeto de uso pessoal e não comercial. Veja os termos completos em [LICENSE](./LICENSE).

---

> 💫 *"Do edital à aprovação, com método e constância."*
