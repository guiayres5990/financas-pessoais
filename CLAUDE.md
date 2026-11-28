# FALC — finanças pessoais para jovens e estudantes

App web para anotar gastos e ganhos, ver o mês por categoria e fechar o mês com relatório em PDF (antigo "Capital Hub"; virou **FALC** em nov/2026).
Dono: Guizera (19, Administração na FGV, São Paulo). Ele está aprendendo: explique de forma clara, simples e passo a passo.

- Site: https://financas-pessoais-gray.vercel.app · Repo: github.com/guiayres5990/financas-pessoais (a Vercel publica sozinha a cada `git push` na `main`).
- Pasta: `C:\Users\windows\OneDrive\Área de Trabalho\financas-pessoais` (`C:\projetos\financas-pessoais` é cópia antiga: não usar).
- Detalhes: `docs/estado-do-projeto.md` (como está cada tela, com commits) e `docs/pendencias.md` (pendentes, decisões do dono, já prontos).

## Stack

- React 18 + Vite 4; Firebase Auth (e-mail/senha + Google por `signInWithRedirect`); Firestore (projeto `financas-pessoais-14ce7`); jsPDF (PDF desenhado direto, Helvetica); Phosphor Icons.
- Fontes: **Newsreader** nos títulos (token único `--font-display`, pacote `@fontsource-variable/newsreader`, só latin, em `src/fontes.css`) e **DM Sans** no texto (Google Fonts).
- Coleções: `transacoes`, `subcategorias`, `perfis/{uid}`; cada usuário só acessa os próprios dados. `firestore.rules` é só cópia (v4) das regras do console.
- Só **português e inglês** (`src/i18n.js`); todo texto novo nos 2 idiomas. Preferências no navegador: `fp_lang`, `fp_theme`, `falc:diaPagamento`.

## REGRA DE DADOS (vale para tudo)

- NUNCA criar, alterar nem apagar dados no Firebase (Firestore ou Authentication): nada de lançamentos, atalhos, perfis, contas de teste, seeds ou migrações.
- NUNCA testar gravações logado na conta real do dono. Para o que grava, passe ao dono o passo a passo para testar numa conta de teste dele.
- NUNCA publicar regras do Firestore (`firebase deploy`) nem mexer em credenciais/config do Firebase. Se algo exigir gravar dados, PARE e pergunte.
- Conferir telas logadas: Vite temporário com `./firebase`, `firebase/auth` e `firebase/firestore` trocados por mocks em memória; no fim apagar os mocks e `node_modules/.vite`, nunca commitar.

## Comandos (o dono usa CMD; rodar dentro da pasta do projeto)

- `npm run dev` (servidor local) · `npm run build` (sempre antes de commit) · `npm run test:valor` (testes do `parseValor`, sem Firebase).
- `git status` → `git add -A` → `git commit -m "..."` → `git push`. OneDrive: o repo tem `git config windows.appendAtomically false`.

## Mapa dos arquivos principais

| Arquivo | O que tem |
|---|---|
| `src/App.jsx` | Login/cadastro, rotas e telas (Visão geral, Histórico, Relatório, Perfil), leitura dos dados, formulário do lançamento, CSV, erros/offline, exclusão de conta |
| `src/PainelLancamento.jsx` | "Casca" do painel Novo lançamento (foco preso, Esc, "Descartar o lançamento?") |
| `src/Relatorio.jsx` | Relatório por ciclo de pagamento (`cicloDatas`, setas, `falc:diaPagamento`) e PDF |
| `src/PageHeader.jsx` · `src/Vazios.jsx` | Cabeçalho das páginas · telas vazias (`BoasVindas`, `Vazio`) |
| `src/categorias.js` | Categorias: `CATS_BASE` (despesas), `CATS_RECEITA`, `CAT_PADRAO`, `catsDoTipo`, `infoCategoria` (rótulo/cor; desconhecida = neutra) |
| `src/parseValor.js` · `src/ordenar.js` | Leitura de valor (`1.000,50`) · ordem das listas e `isoLocal` (data local) |
| `src/theme.css` · `src/fontes.css` | Tokens e todos os estilos · `@font-face` da Newsreader |
| `src/i18n.js` | Textos PT/EN, `qtdLanc`, `idiomaInicial` |
| `src/Landing.jsx` · `src/Privacidade.jsx` · `src/Perfil.jsx` · `src/MenuConta.jsx` | Landing · Política (`#/privacidade`) · Perfil · menu da conta |
| `src/config.js` | `FEEDBACK_URL` (vazio = e-mail) e `FEEDBACK_EMAIL` |
| `src/firebase.js` | Config do Firebase: não mexer |

## Regras que valem sempre

- Nome **FALC** em maiúsculas. Paleta café + bege só por tokens do `theme.css` (nada de cor fixa na tela; cores fixas só no PDF). Não mudar cores, fontes ou logo (`src/Logo.jsx`) sem o dono pedir.
- Todo valor em dinheiro passa por `parseValor(texto, lang)`; contagens por `qtdLanc`; datas de hoje por `isoLocal()` (nunca `toISOString`); listas por `ordenarLancamentos`.
- Relatório: `cicloDatas(dia, k)` é a fonte única do ciclo (dia N do mês anterior até a véspera do dia N).
- Celular: toque de 44px e campos de 16px até 900px; lista em blocos e menu em linha própria até 600px. Contraste AA nos dois temas; foco só em `:focus-visible`.
- `perfis/{uid}` sempre com `setDoc` sem merge; `subcategorias` sem `orderBy`; categorias só por `src/categorias.js` (`cat` guarda a chave interna, nunca o texto traduzido; não renomear chaves; nada de migrar lançamentos antigos); PDF sem html2canvas e sem "−".

## Decisões do dono (resumo; lista completa em `docs/pendencias.md`)

- Fonte dos títulos: Newsreader (o "j" e o "f" da Fraunces incomodavam), 28/11/2026.
- `--color-neutral-600` do escuro em `#958777` (WCAG AA), 28/11/2026. "Plano gratuito" retirado do cartão da conta, 28/11/2026.
- Categorias próprias para receita (Mesada, Salário, Renda extra, Presente, Rendimentos, Outros), 28/11/2026. CPF continua opcional no Perfil, mesmo sem função no app, 28/11/2026.
- Relatório por ciclo de pagamento, mantendo os atalhos "Dia N". Cartão "Projeção do mês" removido.
- Novo lançamento é um painel (aba Lançar removida). **Despesa** exige atalho OU detalhe; em **receita** os dois são opcionais e, vazios, `desc` vira o nome da categoria no idioma atual (ex.: "Mesada"), 28/11/2026. Ao trocar para Despesa a categoria volta sempre para Alimentação.
- Menores de 18 podem usar (menores de 12 com responsável). CPF, telefone, nascimento e foto opcionais (foto sem Storage).
- Sem simulador, sem atalhos prontos, sem espanhol, sem seletor de idioma na Política, sem nome pessoal na Política; textos da Landing só repetem o que a Política afirma.

## Pendente (curto; detalhes em `docs/pendencias.md`)

- Dono: criar o formulário de feedback e passar o link para `FEEDBACK_URL`.
- Dono, no Firebase: "Public-facing name" = FALC, e-mail de redefinição de senha em PT, nome na tela de permissão do Google.
- Testar em celular real e fazer a primeira rodada com 3 a 5 pessoas.
- Brecha do aceite da Política no botão Google da aba "Entrar"; App Check; textos de erro do login e do PDF só em PT.

## Manutenção deste arquivo

1. Ao terminar uma tarefa que mude o projeto, atualize este arquivo no mesmo commit (só o que mudou, curto, até ~90 linhas); detalhes vão para `docs/estado-do-projeto.md` e pendências para `docs/pendencias.md`.
2. Registre as decisões do dono. Mantenha a REGRA DE DADOS. No fim de cada tarefa, diga em uma linha o que foi atualizado aqui.
