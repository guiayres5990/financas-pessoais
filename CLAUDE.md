# FALC — finanças pessoais para jovens e estudantes

App web para jovens e estudantes anotarem gastos e ganhos, verem o mês por categoria e fecharem o mês com relatório (antigo "Capital Hub"; virou **FALC** em nov/2026).
Dono: Guizera (19, Administração na FGV, São Paulo). Ele está aprendendo: explique de forma clara, simples e passo a passo.

- Site: https://financas-pessoais-gray.vercel.app · Repo: github.com/guiayres5990/financas-pessoais (deploy automático na Vercel a cada `git push` na `main`).
- Pasta: `C:\Users\windows\OneDrive\Área de Trabalho\financas-pessoais`. (`C:\projetos\financas-pessoais` é uma cópia antiga: não usar.)

## Stack

- React 18 + Vite 4; Firebase Auth (e-mail/senha + Google por `signInWithRedirect`); Firestore (projeto `financas-pessoais-14ce7`); jsPDF (PDF desenhado direto); Phosphor Icons (regular + bold); DM Sans pelo Google Fonts; Newsreader pelo pacote `@fontsource-variable/newsreader` (só latin, em `src/fontes.css`).
- Coleções: `transacoes`, `subcategorias`, `perfis/{uid}` (campos e regras em `docs/estado-do-projeto.md`). Cada usuário só acessa os próprios dados.
- App só em **português e inglês** (espanhol removido em nov/2026). Textos em `src/i18n.js`; **todo texto novo nos 2 idiomas**. Idioma em `fp_lang` lido por `idiomaInicial()`/`normalizarIdioma()` (padrão PT; "es" salvo ou navegador em espanhol → EN), tema em `fp_theme`.

## REGRA DE DADOS (vale para tudo)

- NUNCA criar, alterar nem apagar dados no Firebase (Firestore ou Authentication): nada de lançamentos, atalhos, perfis ou contas de teste, seeds, migrações ou chamadas ao banco pelo terminal.
- NUNCA testar gravações logado na conta real do dono. Teste só visual, build e revisão de código; para o que grava no banco, passe ao dono o passo a passo para ele testar numa conta de teste dele.
- NUNCA publicar regras do Firestore nem mexer em credenciais/config do Firebase (as regras já foram publicadas pelo dono no console). `firestore.rules` na raiz é só uma cópia da versão publicada (v4), para consulta: a fonte oficial é o console. Nunca rodar `firebase deploy`.
- Se algo exigir gravar dados para funcionar, PARE e pergunte.
- Para conferir telas logadas: config temporária do Vite trocando `./firebase`, `firebase/auth` e `firebase/firestore` por mocks em memória; apagar no fim e nunca commitar. Apagar também `node_modules/.vite` (o Vite guarda os mocks no cache e reaproveita na próxima vez).

## Regras de manutenção deste arquivo

1. Ao terminar qualquer tarefa que mude o projeto (telas, textos da política, coleções do Firestore, regras de segurança, rotas, paleta, dependências, comandos), atualize este CLAUDE.md **no mesmo commit da tarefa**, sem esperar o dono pedir. Se for detalhe, atualize `docs/estado-do-projeto.md`; se resolver ou criar pendência, atualize `docs/pendencias.md`.
2. Atualize só o que mudou, em poucas linhas. Mantenha este arquivo curto (até ~150 linhas) e organizado por tópicos. Remova o que ficou desatualizado em vez de acumular.
3. Registre sempre as decisões do dono (resumo aqui; lista completa em `docs/estado-do-projeto.md`, seção "Decisões do dono").
4. Mantenha a REGRA DE DADOS.
5. No fim de cada tarefa, diga ao dono em uma linha o que foi atualizado aqui.

## Design e marca

- Nome sempre **FALC**, em maiúsculas. Não mudar cores, fontes ou logo sem o dono pedir.
- Paleta café + bege, sempre pelos tokens do `src/theme.css` (nunca cor fixa no JSX):

| Uso | Escuro (padrão) | Claro |
|---|---|---|
| Fundo / superfície | `#15100D` / `#201813` | `#F4EEE4` / `#FBF8F3` |
| Texto | `#F3ECE2` | `#1F1812` |
| Acento | `#D9C7A3` | `#7A6240` |
| Despesas (coral) | `#E19A8B` / barras `#BE6B5C` | `#A5503F` |
| Logo (`--logo-falcao` / `--logo-texto`) | `#D9C7A3` / `#F3ECE2` | `#7A6240` / `#1F1812` |

- Fontes: **Newsreader** nos títulos (token único `--font-display`), **DM Sans** no texto. Títulos: peso 500, `font-optical-sizing: auto`, `letter-spacing: -0.01em`, `text-wrap: balance` (sem palavra sozinha na última linha) e algarismos `lining-nums`; valores em R$ com `lining-nums tabular-nums`. Carregada só o subset latin, estilo normal, `font-display: swap` (`src/fontes.css`). Trocou a Fraunces em 28/11/2026 (decisão do dono: o "j" e o "f" da Fraunces incomodavam); para voltar, `git revert` do commit "Fonte dos títulos: Newsreader" (a Fraunces está no commit `afa50a2`). Não trocar a fonte por conta própria.
- Logo: `src/Logo.jsx` com as formas originais do Recraft (não redesenhar), variantes `horizontal`, `vertical` e `simbolo`. Regerar com `node scripts/gerar-logo.js <pasta com falc-horizontal.svg e falc-simbolo.svg>`.
- Frase de efeito: "Veja seu dinheiro com olhos de falcão." (EN "See your money through a falcon's eyes.").
- Classes: `.btn-cheio` (ação principal), `.btn-grande` (48px), `.btn-voltar`, `.link-destaque` (links da Política, exceto no menu da conta), `.link-alvo` (toque de 44px), `.table-scroll`.
- Sombra dos cartões: tokens `--shadow-card` (repouso), `--shadow-card-hover` (grande e difusa; no escuro com borda bege suave) e `--card-hover-lift` (-4px) no `theme.css`. Classe `.card-hover`: sobe e ganha sombra no hover/foco (Landing: passos, recursos, LGPD, cartão do hero). `.card-hover .card-hover-fixo`: só a sombra, sem subir (login, KPIs, categorias e projeção do dashboard, cartões do Relatório). Sem movimento com `prefers-reduced-motion` e sem hover em telas de toque. Não usar em tabelas, linhas, campos, gráficos, modais, menus, barra lateral nem contêineres de página.
- Contêiner do app: `.content` e `.topbar-inner` com até 1240px, centralizados e com o mesmo padding → o "Novo lançamento" alinha com a borda direita dos cartões. Títulos de cartão (`.card-title`, `.perfil-titulo`): DM Sans 16px, peso 600.
- Contagens: sempre `qtdLanc(n, t)` de `src/i18n.js` ("1 lançamento" / "N lançamentos"; EN "1 entry" / "N entries"), nunca "lançamento(s)".
- Relatório: atalhos "Dia N" = Início no dia N do mês passado e Fim na véspera do dia N deste mês ("Dia 10" = 10/10 a 09/11; "Dia 1" = 01/10 a 31/10), para o mesmo dia não entrar em dois ciclos. Rótulo "Ciclo de pagamento: recebo no dia"; cada atalho mostra o período (EN com nome do mês, "Oct 10 to Nov 9") e, abaixo dos campos, "Período: …" por extenso. Início depois do Fim → aviso "A data inicial deve ser anterior à final." e PDF desativado. Com um atalho selecionado, setas ‹ › navegam entre ciclos: para trás até o ciclo do 1º lançamento (usa os `txs` já carregados), para frente até o ciclo que contém hoje (etiqueta "em andamento"). O dia escolhido fica só no localStorage (`falc:diaPagamento`, com try/catch), nunca no Firestore/perfil; clicar de novo no atalho desmarca e apaga; editar as datas à mão esconde as setas e mantém o dia guardado. Fonte única: com atalho selecionado, Início/Fim = `cicloDatas(dia, desloc)` (não há estado de datas copiado); o atalho selecionado, as setas, os campos, "Período:", a prévia e o PDF leem daí, e todo texto de data usa o mesmo `fmtData` (PT "15/10", EN "Oct 15"; com ano na linha "Período:"). Clicar num atalho (ou restaurar o dia guardado) abre o ciclo mais recente que tem lançamentos (só `txs` já carregados); sem nenhum, o ciclo em andamento. Atalhos não selecionados mostram esse mesmo ciclo que aplicariam.
- Datas "de hoje" sempre com `isoLocal()` (`src/ordenar.js`), nunca `toISOString()` (UTC: no Brasil depois das 21h vira o dia seguinte).
- Ordem das listas (Histórico, Relatório, PDF, CSV): `ordenarLancamentos` (`src/ordenar.js`) = data decrescente e, no mesmo dia, `criadoEm` decrescente.
- Logo da barra lateral é um botão ("Ir para a Visão geral") que leva à Visão geral (já nela: volta ao topo). Foco: contorno só em `:focus-visible` (teclado), nunca no clique.
- Cabeçalho das páginas do app: sempre `src/PageHeader.jsx` (título em Newsreader `clamp(28px, …, 36px)` + subtítulo opcional em DM Sans 16px, ações à direita como o seletor de mês). Fica dentro de `.content`, na borda dos cartões, com 24px (20px no celular) até o 1º cartão. A barra do topo só tem controles globais (ocultar valores, idioma, tema, novo lançamento).
- Celular e tema escuro (passada de qualidade, nov/2026): até 900px, botões/menu/abas/atalhos/setas/chips com 44px e campos com 16px (iPhone não dá zoom); até 600px a lista do Histórico e do Relatório (`.table-lanc`) vira blocos (descrição/categoria/data à esquerda, valor e lixeira à direita) e o menu fica numa linha própria; até 400px colunas do gráfico sem espaço entre meses (44px de toque) e menu só com texto. `color-scheme` por tema (campos nativos seguem o tema); placeholders com token (`--color-neutral-500` no escuro, `-400` no claro); o tema salvo é aplicado por um script no `<head>` do `index.html` antes da pintura (sem piscar). Nada de cor fixa em tela: só tokens (as cores fixas ficam só no PDF, que é sempre claro).
- Responsivo (1440, 768, 375, 320), sem rolagem lateral, alvos de toque de 44px, contraste nos dois temas, foco de teclado visível.

## Decisões do dono (resumo)

- Menores de 18 podem usar o app (menores de 12 com conta criada e acompanhada por um responsável).
- CPF, telefone, nascimento e foto são opcionais. Foto sem Firebase Storage.
- Novo lançamento é um **painel** (`src/PainelLancamento.jsx`; TESTE, para desfazer: `git revert` do commit "Painel de novo lançamento (teste)" (achar com `git log --oneline --grep "Painel de novo"`)): botão "Novo lançamento" do topo (no celular, botão flutuante "+" de 56px) abre lateral de 440px à direita (celular: tela cheia de baixo), sobre qualquer página. Não existe mais a aba/página Lançar; `#/lancar` vai para a Visão geral e abre o painel. Com algo preenchido, fundo/Esc/✕ perguntam "Descartar o lançamento?" dentro do painel (nunca `window.confirm`); Cancelar fecha direto. Salvou: fecha e mostra "Lançamento salvo". Sem a dica "use o mesmo texto para gastos recorrentes".
- Visão geral: KPIs (receitas, despesas, saldo) e uma linha com "Despesas por categoria" (60%) e "Últimos 6 meses" (40%), mesma altura; empilham até 900px. Sem cartão "Projeção do mês" (removido em nov/2026, com o cálculo e os textos).
- Telas vazias (`src/Vazios.jsx`): conta sem nenhum lançamento → cartão de boas-vindas no lugar de categorias e gráfico (KPIs com R$ 0,00), com botão que abre o painel; mês vazio → "Nenhum lançamento neste mês." + "Novo lançamento"; Histórico vazio, busca sem resultado e Relatório vazio (PDF desativado) com mensagem própria. Só usam os lançamentos já carregados (`txs`), sem consulta nova ao Firestore. Cartões vazios com sombra de repouso, sem hover.
- Erros e conexão: se a leitura dos lançamentos falhar, a tela mostra "Não foi possível carregar seus lançamentos…" com "Tentar de novo" (refaz a leitura; diferente da conta vazia). Sem internet (`navigator.onLine`): faixa no topo do app; salvar lançamento/atalho e excluir atalho avisam na hora (o Firestore deixaria "Salvando…" esperando) e mantêm o que foi digitado. Nada de `window.alert` (só o `confirm` de excluir atalho).
- Feedback: item "Enviar feedback" no menu da conta (entre Legal e Sair). Link em `src/config.js` (`FEEDBACK_URL`); vazio → e-mail para `FEEDBACK_EMAIL` com assunto e roteiro. Esse e-mail não é usado em outro lugar além da Política.
- Landing: 8 recursos (o 8º é "Ocultar valores"), grade de 4 colunas (2 até 1100px, 1 até 600px).
- Gráfico "Últimos 6 meses": cada mês é um botão com tooltip (receitas, despesas e saldo no formato do idioma) por mouse, toque ou Tab; mês atual em destaque (rótulo em negrito, barras cheias; anteriores com 50%); mês vazio só com traço neutro.
- Lançamento: obrigatório escolher um atalho OU escrever um detalhe. Bloco "Do que foi esse lançamento?" com dica neutra; erro em coral só depois de tentar salvar (some ao preencher); sem atalhos na categoria, botão "Crie seu primeiro atalho" em destaque.
- Sem simulador, sem atalhos prontos, sem seletor de idioma na Política, sem destaque no "Legal" do menu, sem nome pessoal na Política.
- Textos da Landing sobre dados só repetem o que a Política afirma.
- `--color-neutral-600` do escuro ajustado para `#958777` para passar WCAG AA (decisão do dono, 28/11/2026). O claro segue `#75675A`.
- Rótulo "Plano gratuito" retirado da interface: o cartão da conta mostra só avatar, nome e seta (decisão do dono, 28/11/2026).
- Rodapé da Landing só com o essencial: logo, "Política de Privacidade" e "FALC · feito no Brasil · privacidade primeiro". Idioma e tema ficam só no cabeçalho do topo.

## Comandos úteis

- O dono usa **CMD** (PowerShell bloqueia npm). Comandos rodam dentro da pasta do projeto.
- `npm run dev` — servidor local para conferir telas.
- `npm run build` — sempre antes de commit/push.
- `npm run test:valor` — testa a leitura de valores (`parseValor`), sem Firebase.
- `git status` → `git add -A` → `git commit -m "..."` → `git push` (a Vercel publica sozinha).
- OneDrive: o repo tem `git config windows.appendAtomically false` (sem isso o commit falha).

## Cuidados que já custaram caro

- PDF: nunca html2canvas (falha com `oklch`); evitar "−" (U+2212) no PDF.
- Usar `CATS_BASE` (não `CATS`); não exportar nada de dentro de componente.
- Todo campo de dinheiro usa `parseValor(texto, lang)` de `src/parseValor.js` (nunca `parseFloat`/`Number` direto): `type="text"` + `inputMode="decimal"`, prévia "Será salvo: R$ …" e nada é gravado se a leitura der erro. Caso novo → acrescentar em `scripts/testar-valor.mjs`.
- `node_modules/` e `dist/` fora do git.
- `perfis/{uid}` sempre com `setDoc` sem merge (campo vazio some); `subcategorias` sem `orderBy`.
- Textos com `\` (caminhos Windows): editar por script em arquivo, não pelo terminal.

## Arquivos importantes

- `src/App.jsx` (telas, login, perfil, CSV, exclusão de conta), `src/Landing.jsx`, `src/Privacidade.jsx`, `src/Perfil.jsx` + `src/perfilUtil.js` + `src/Avatar.jsx`, `src/MenuConta.jsx`, `src/PageHeader.jsx`, `src/Vazios.jsx`, `src/Relatorio.jsx`, `src/Logo.jsx`, `src/i18n.js`, `src/theme.css`, `src/firebase.js` (não mexer), `firestore.rules` (cópia das regras, só leitura), `index.html`, `scripts/gerar-logo.js`.

---

Histórico detalhado em docs/estado-do-projeto.md e pendências em docs/pendencias.md. Leia só quando precisar.
