# FALC — estado do projeto

Como está cada parte do app hoje, com os commits. O resumo para toda sessão fica no `CLAUDE.md`; o que falta e as decisões do dono ficam em `docs/pendencias.md`.
Última revisão: 28/11/2026 (commit `ff202ff`, fonte Newsreader). Conferido no código, não por suposição.

---

## 1. Estrutura

- App web de finanças pessoais para jovens e estudantes. Antes "Capital Hub" (mascote "Oink"); virou **FALC** em nov/2026.
- Produção: https://financas-pessoais-gray.vercel.app (deploy automático na Vercel a cada `git push` na `main` de github.com/guiayres5990/financas-pessoais).
- Pasta: `C:\Users\windows\OneDrive\Área de Trabalho\financas-pessoais` (no OneDrive). `C:\projetos\financas-pessoais` é cópia antiga: não usar.
- Stack: React 18 + Vite 4, Firebase Auth (e-mail/senha + Google por redirect), Firestore (`financas-pessoais-14ce7`), jsPDF, Phosphor Icons (via unpkg), DM Sans (Google Fonts) e Newsreader (`@fontsource-variable/newsreader`). `sharp` só como devDependency (gerar logo).

| Arquivo | Para que serve |
|---|---|
| `index.html` | Título, favicon, fontes do Google (DM Sans), ícones Phosphor e script que aplica o tema salvo antes da pintura |
| `src/main.jsx` | Monta o `App` e importa `fontes.css` e `theme.css` |
| `src/App.jsx` | Login/cadastro, rotas (landing → login → app; `#/privacidade`; `#/lancar` → Visão geral + painel), Visão geral, Histórico, Perfil, formulário do lançamento, leitura dos dados (com erro e "Tentar de novo"), aviso offline, CSV, exclusão de conta. Exporta `fmt` (e reexporta `CATS_BASE`) |
| `src/PainelLancamento.jsx` | Casca do painel Novo lançamento: fundo, `role="dialog"` + `aria-modal`, foco preso, Esc, "Descartar o lançamento?", animação de 200ms |
| `src/Relatorio.jsx` | Relatório por período/ciclo de pagamento e PDF (jsPDF, Helvetica) |
| `src/PageHeader.jsx` | Cabeçalho das páginas do app (título, subtítulo, ações à direita) |
| `src/Vazios.jsx` | `BoasVindas` (conta sem lançamentos) e `Vazio` (mensagens de tela vazia/erro) |
| `src/categorias.js` | Categorias: `CATS_BASE` (despesas), `CATS_RECEITA` (receitas), `CAT_PADRAO`, `catsDoTipo`, `catValidaNoTipo`, `infoCategoria` (rótulo e cor de qualquer chave; desconhecida = cor neutra) |
| `src/parseValor.js` | Leitura do valor digitado (PT `1.000,50`; EN `1,000.50`) |
| `src/ordenar.js` | `ordenarLancamentos` (data desc, depois `criadoEm` desc) e `isoLocal` (data local AAAA-MM-DD) |
| `src/config.js` | `FEEDBACK_URL` (vazio por enquanto) e `FEEDBACK_EMAIL` |
| `src/i18n.js` | Textos PT/EN, `LANGS`, `idiomaInicial`, `normalizarIdioma`, `qtdLanc` |
| `src/theme.css` · `src/fontes.css` | Tokens e estilos · `@font-face` da Newsreader (só latin) |
| `src/Landing.jsx` · `src/Privacidade.jsx` | Página inicial · Política de Privacidade |
| `src/Perfil.jsx` · `src/perfilUtil.js` · `src/Avatar.jsx` · `src/MenuConta.jsx` | Perfil · validações/máscaras/foto · avatar · menu da conta |
| `src/Logo.jsx` · `scripts/gerar-logo.js` | Logo em SVG (`horizontal`, `vertical`, `simbolo`) · gerador |
| `src/subcategorias.js` | `MAX_SUB = 40` |
| `src/firebase.js` | Inicializa o Firebase. Não mexer |
| `scripts/testar-valor.mjs` | `npm run test:valor` (21 casos) |
| `firestore.rules` | Cópia das regras v4 do console, só para consulta |

---

## 2. Firestore

Cada usuário só acessa os próprios dados (por `uid`). Regras publicadas pelo dono no console (fonte oficial); `firestore.rules` é cópia da v4. Nunca `firebase deploy`.

A v4: `transacoes` e `subcategorias` só criar/ler/apagar (edição negada); `perfis/{uid}` criar e atualizar. Só os campos abaixo; `valor` > 0 e < 1 bilhão, `desc` 1–200, `cat` até 30, `data` com 10 caracteres, `criadoEm`/`atualizadoEm` como data; `foto` até 150.000 caracteres (`data:image/jpeg|png|webp;base64`). O resto do banco é fechado. Conferido: o app grava exatamente isso.

| Coleção | Campos | Observações |
|---|---|---|
| `transacoes` | `uid`, `tipo`, `valor`, `desc` (1–200, obrigatória pela regra; receita sem detalhe grava o nome da categoria), `cat`, `data` (AAAA-MM-DD), `criadoEm`, `sub` (opcional, até 40) | `cat` guarda a **chave interna** (ex.: `alimentacao`, `salario`), nunca o texto traduzido, desde o 1º commit; trocar o idioma só muda o rótulo. Leitura `where(uid)` + `orderBy("data","desc")` (índice uid asc + data desc); a tela reordena com `ordenarLancamentos` |
| `subcategorias` | `uid`, `cat`, `nome` (1–40), `criadoEm` (`serverTimestamp`) | Atalhos do usuário. Sem `orderBy` |
| `perfis/{uid}` | `apelido` (1–30), `atualizadoEm`; opcionais `cpf`, `nascimento`, `telefone`, `foto` | Sempre `setDoc` sem merge, só com campos preenchidos |

Exclusão de conta: apaga `transacoes`, `subcategorias` e `perfis/{uid}` em lotes de até 400 e só depois a conta.

---

## 3. Marca e tema

- Nome **FALC** em maiúsculas. Paleta café + bege por tokens:

| Uso | Escuro (padrão) | Claro |
|---|---|---|
| Fundo / superfície | `#15100D` / `#201813` | `#F4EEE4` / `#FBF8F3` |
| Texto / texto secundário (`--color-neutral-600`) | `#F3ECE2` / `#958777` | `#1F1812` / `#75675A` |
| Acento | `#D9C7A3` | `#7A6240` |
| Despesas (coral) | `#E19A8B`, barras `#BE6B5C` | `#A5503F` |

- `--color-neutral-600` do escuro: `#958777` desde `afa50a2` (5,41:1 no fundo, 5,00:1 na superfície, 4,51:1 em `#2A211B`; antes `#8A7C6D`, 4,32:1).
- Fontes (`ff202ff`): Newsreader nos títulos (`--font-display` = `"Newsreader Variable", Georgia, serif`; só o arquivo latin com eixos de peso e tamanho óptico, 132 kB, `font-display: swap`); títulos com peso 500, `font-optical-sizing: auto`, `letter-spacing: -0.01em`, `text-wrap: balance`, `lining-nums`; valores em R$ com `lining-nums tabular-nums`. DM Sans no texto. Para voltar à Fraunces: `git revert ff202ff` (Fraunces no `afa50a2`).
- Logo (`src/Logo.jsx`, formas do Recraft): barra lateral 30px (símbolo no celular), Landing 36px, rodapé 28px, CTA 180/140px, login 240/96px. Ícones em `public/` (favicon, apple-touch-icon, falcão do PDF).
- Tema: escuro padrão; `fp_theme` aplicado no `<head>` antes da pintura (sem piscar); `color-scheme` por tema.

---

## 4. Funcionalidades

- **Landing** (`071da5d`, `c294d85`, `9090169`, `76e7234`, `ff202ff`): hero "Veja seu dinheiro com olhos de falcão." com cartão de exemplo do saldo; "Como funciona" (Anote, Veja = "A visão geral mostra o mês por categoria e a evolução dos últimos 6 meses.", Feche o mês); 8 recursos (o 8º é "Ocultar valores"), grade 4/2/1 colunas; bloco LGPD; CTA; rodapé só com logo, Política e "FALC · feito no Brasil · privacidade primeiro". Idioma e tema só no cabeçalho.
- **Login e cadastro** (`071da5d`, `8310e97`): 2 colunas (falcão e frase à esquerda). Títulos "Bem-vindo de volta" e "Crie sua conta", sem subtítulo; abas com fundo suave + borda de 1px; "Esqueci minha senha" em acento. Entrar cabe em 800px de altura, Criar conta em 840px. Aceite da Política obrigatório no cadastro. Primeiro acesso pede o apelido.
- **Visão geral** (`f748a66`, `fbb21e8`, `e531972`): 3 KPIs (Receitas, Despesas, Saldo); "Despesas por categoria" (60%) e "Últimos 6 meses" (40%) lado a lado, empilhando até 900px. Gráfico com tooltip (receitas, despesas, saldo) por mouse, toque e Tab e mês atual em destaque. **Sem o cartão "Projeção do mês"** (removido com o cálculo e os textos em `f748a66`).
- **Painel Novo lançamento** (`c4b1dd2`, `ea7b528`, `c1b79f1`, `8310e97`): abre pelo "Novo lançamento" do topo (no celular, botão "+" de 56px) sobre qualquer página; lateral de 440px no desktop, tela cheia no celular. Despesa/Receita, valor com `parseValor` e prévia "Será salvo: R$ …", categoria, data, atalhos ("+ Novo", "Crie seu primeiro atalho", ×), detalhe. Despesa exige atalho OU detalhe (erro só depois de tentar salvar). Receita: bloco "Detalhe (opcional)", sem erro nunca; sem atalho nem detalhe, `desc` = nome da categoria no idioma atual ("Receita sem classificação obrigatória", 28/11/2026). "Salvar lançamento" primário. Fundo/Esc/✕ com algo preenchido perguntam "Descartar o lançamento?". Ao salvar: fecha e mostra "Lançamento salvo". `#/lancar` abre a Visão geral com o painel. A aba Lançar não existe mais.
- **Categorias** ("Categorias próprias para receita", 28/11/2026): despesas Moradia, Alimentação, Transporte, Lazer, Saúde, Educação, Outros; receitas Mesada, Salário, Renda extra, Presente, Rendimentos, Outros (`outros_receita`). Cores das receitas são apelidos das cores de categoria (`--cat-mesada` = transporte, salário = saúde, renda extra = lazer, presente = educação, rendimentos = moradia, outros = outros). O painel mostra só a lista do tipo; trocar Despesa/Receita volta para Alimentação/Mesada e limpa o atalho. Lançamentos antigos não foram migrados: receita com categoria de despesa aparece com o rótulo e a cor dela; chave desconhecida aparece com o texto guardado em cor neutra. "Despesas por categoria" e o PDF continuam só com despesas.
- **Histórico** (`8310e97`, `ce5c75c`, `9dee261`): lista do mês com busca, ordem `ordenarLancamentos`, receitas em acento e despesas na cor do texto, lixeira de 44px com confirmação, rodapé "N lançamentos". No celular, cada linha vira um bloco.
- **Relatório** (`8310e97`, `ce5c75c`, `3386168`, `6552009`, `76e7234`): atalhos "Dia N" sob "Ciclo de pagamento: recebo no dia"; ciclo = dia N do mês anterior até a véspera do dia N (`cicloDatas(dia, k)`, fonte única para atalho, setas, campos, "Período:", prévia e PDF). Clicar num atalho abre o ciclo mais recente com lançamentos (senão o em andamento). Setas ‹ › entre ciclos, do ciclo do 1º lançamento até o de hoje (etiqueta "em andamento"). Dia guardado em `localStorage["falc:diaPagamento"]` (try/catch), restaurado ao abrir; clicar de novo desmarca e apaga; editar datas à mão esconde as setas. Início > Fim → aviso e PDF desativado. Ciclo/período vazio → mensagem e PDF desativado. PDF com Helvetica e fundo branco.
- **Telas vazias** (`e531972`): conta sem lançamentos → cartão "Bem-vindo ao FALC, {apelido}!" com botão "Fazer meu primeiro lançamento" e 3 passos; mês vazio, Histórico vazio, busca sem resultado e Relatório vazio com mensagens próprias. Só com os dados já carregados.
- **Erros e offline** (`76e7234`): falha ao ler os lançamentos → "Não foi possível carregar seus lançamentos. Confira sua internet." com "Tentar de novo" (diferente da conta vazia); sem internet → faixa no topo do app que some ao reconectar; salvar lançamento/atalho e excluir atalho sem internet avisam na hora, sem travar em "Salvando…", e mantêm o que foi digitado; sem `window.alert`.
- **Feedback** (`76e7234`): "Enviar feedback" no menu da conta (entre Legal e Sair), com "Versão de teste · conte o que achou". `FEEDBACK_URL` vazio → e-mail para falc.empresa@gmail.com com assunto "Feedback FALC" e roteiro; preenchido → abre o link em nova aba.
- **Menu e cabeçalho** (`df59ca5`, `ce5c75c`, `afa50a2`): `PageHeader` alinhado aos cartões em todas as páginas; barra do topo com Ocultar valores, idioma, tema e Novo lançamento; contêiner de até 1240px. Logo da barra lateral leva à Visão geral. Cartão da conta só com avatar, nome e seta ("Plano gratuito" retirado); menu: Perfil, Exportar CSV, Legal, Enviar feedback, Sair.
- **Perfil** (`8310e97`, `76e7234`): Conta (e-mail, nome de exibição, avatar com foto opcional), Dados opcionais (CPF, nascimento, telefone; CPF mantido por decisão do dono em 28/11/2026; data vazia na cor dos placeholders), Zona de perigo (excluir conta, exige login recente e digitar a palavra).
- **Política** (`#/privacidade`): pública, no idioma salvo, sem seletor de idioma, contato falc.empresa@gmail.com, 11 seções, regras para menores de idade.
- **Idiomas** (`fbb21e8`): só PT e EN; "es" salvo ou navegador em espanhol abre em inglês.
- **Celular e tema escuro** (`9dee261`, `afa50a2`): toque de 44px e campos de 16px até 900px; lista em blocos e menu em linha própria até 600px; contraste AA nos dois temas; placeholders por token; sem rolagem lateral em 320px.
- **CSV**: `falc-lancamentos-AAAA-MM-DD.csv` (BOM, `;`, CRLF), na ordem `ordenarLancamentos`.

---

## 5. Linha do tempo desde o handoff (`8fc3771`)

| Commit | O que foi feito |
|---|---|
| `9090169` | Rodapé da Landing só com o essencial; sombra e elevação nos cartões |
| `d9856f5` | Arquivos sem uso removidos; cópia das regras v4 em `firestore.rules` |
| `c1b79f1` | `parseValor`: "1.000,50" lido certo, entradas inválidas recusadas, `test:valor` |
| `535ffe0` | Pendências: anota o commit da correção do valor |
| `ea7b528` | Lançamento: bloco único "Do que foi esse lançamento?" |
| `df59ca5` | `PageHeader` alinhado aos cartões |
| `c4b1dd2` | Painel de novo lançamento (aba Lançar removida) |
| `fbb21e8` | Só PT e EN; gráfico de 6 meses com tooltip e mês atual |
| `f748a66` | Visão geral sem Projeção; categorias e gráfico lado a lado |
| `e531972` | Telas vazias |
| `8310e97` | Acabamento: Relatório, painel, login, plural, contêiner, títulos |
| `ce5c75c` | Ordem das listas, ciclo até a véspera, datas locais, logo, foco |
| `3386168` | Setas entre ciclos e dia de pagamento lembrado |
| `6552009` | Atalho, setas, campos e "Período:" com o mesmo intervalo |
| `9dee261` | Qualidade: celular (375/320) e tema escuro |
| `76e7234` | Fechamento: Landing, ciclo útil, erros/offline, feedback |
| `afa50a2` | `--color-neutral-600` do escuro AA; sem "Plano gratuito" |
| `ff202ff` | Fonte dos títulos: Newsreader |
| "Categorias próprias para receita" | Lista própria de receitas no painel, Histórico, Relatório, PDF e CSV |
| "Receita sem classificação obrigatória" | Atalho/detalhe opcionais em receita; `desc` preenchida pela categoria |

---

## 6. Problemas já resolvidos (não repetir)

- PDF: html2canvas falha com `oklch` → jsPDF desenhando direto; "−" (U+2212) quebra no PDF → "-"; falcão do PDF em 24mm com compressão `"FAST"`.
- `CATS` vs `CATS_BASE`: usar `CATS_BASE`; não exportar nada de dentro de componente.
- Vercel "vite: Permission denied" → `node_modules/` e `dist/` fora do git.
- Login Google com popup fechava → `signInWithRedirect`.
- OneDrive: commit falhava → `git config windows.appendAtomically false`.
- `toISOString()` virava o dia depois das 21h no Brasil → `isoLocal()`.
- Firestore sem internet deixa a gravação na fila e "Salvando…" esperando → checar `navigator.onLine` antes de gravar.
- Mocks de teste no cache do Vite → apagar `node_modules/.vite` depois de testar.
- Capturas do navegador interno cortam a borda direita com zoom de 125% do Windows → prints com Edge headless.
- Caminhos Windows com `\` em scripts no terminal geraram caractere invisível → editar por script em arquivo.
