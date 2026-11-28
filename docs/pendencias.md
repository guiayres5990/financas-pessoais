# FALC — pendências, decisões do dono e já prontos

Conferido no código e no `git log` em 28/11/2026 (último commit de código: "Receita sem classificação obrigatória").
Sempre respeitar a REGRA DE DADOS do `CLAUDE.md` (nada de gravar no Firebase).

---

## Pendentes

### Para o dono (fora do código)
- **Link do feedback:** criar o formulário e passar o link para `FEEDBACK_URL` em `src/config.js` (hoje está vazio e o item "Enviar feedback" abre um e-mail para falc.empresa@gmail.com).
- **Firebase (console):** trocar o "Public-facing name" do projeto para FALC; traduzir/ajustar o e-mail de redefinição de senha para PT; conferir o nome que aparece na tela de permissão do Google.
- **Teste no celular real** (iPhone e Android): painel Novo lançamento com o teclado aberto, botão "+", lista do Histórico, Relatório e PDF.
- **Primeira rodada com 3 a 5 pessoas** (amigos e família), usando o "Enviar feedback".
- **Testes na conta de teste do dono** (nunca na principal): primeiro acesso e apelido; foto de perfil; dados opcionais (apagar um campo e ver sumir de `perfis/{uid}`); atalhos (criar, usar, excluir); salvar pelo painel (fecha e mostra "Lançamento salvo"); CSV no Excel; exclusão de conta.

### No código (próximos)
- **Brecha no aceite da Política:** o botão Google na aba "Entrar" pode criar conta nova sem marcar a caixa de aceite.
- **Firebase App Check** (proteção extra do banco).
- **Textos só em português:** mensagens de erro do login (`handleAuth` em `src/App.jsx`), `title="Tema"` do botão de tema, "Total" no centro do donut, e no PDF "RELATÓRIO FINANCEIRO" e cabeçalhos da tabela.
- **Rede instável:** o aviso imediato vale quando o aparelho sabe que está offline (`navigator.onLine`); com "internet que não responde", o Firestore ainda pode deixar "Salvando…" esperando (tempo-limite evitado para não duplicar lançamentos).
- **Aviso de sem internet** aparece só no app logado (não na Landing nem no login).

### Ideias futuras
- Botão "mostrar senha" no login (não existe hoje).
- Lembrar o último atalho usado por categoria (não existe hoje).
- Auxiliar financeiro: passo 1 com regras no próprio app, começando por "Dá para gastar por dia" (saldo restante ÷ dias que faltam, tratando saldo zero/negativo e renda irregular); depois, IA opcional.
- Vídeo tutorial na Landing.
- Renomear o projeto na Vercel e no GitHub (hoje `financas-pessoais`) para FALC.
- Domínio próprio.
- Revisão de advogado: registro da marca FALC e a parte da LGPD sobre crianças e adolescentes.
- Dimensão de educação financeira para estudantes.

---

## Decisões do dono

| Decisão | Quando / commit |
|---|---|
| Classificação (atalho OU detalhe) obrigatória só em despesa; em receita é opcional e, sem nenhum dos dois, `desc` = nome da categoria no idioma atual (o banco exige `desc` preenchida). Ao trocar para Despesa a categoria volta sempre para Alimentação | 28/11/2026 · "Receita sem classificação obrigatória" |
| Categorias próprias para receita: Mesada, Salário, Renda extra, Presente, Rendimentos, Outros (chaves novas; lançamentos antigos não são migrados) | 28/11/2026 · "Categorias próprias para receita" |
| CPF continua opcional no Perfil, mesmo sem função no app (não mexer) | 28/11/2026 |
| Fonte dos títulos: Newsreader no lugar da Fraunces (o "j" e o "f" da Fraunces incomodavam); token único `--font-display` | 28/11/2026 · `ff202ff` |
| "Plano gratuito" retirado do cartão da conta | 28/11/2026 · `afa50a2` |
| `--color-neutral-600` do tema escuro em `#958777` para passar WCAG AA (antes `#8A7C6D`) | 28/11/2026 · `afa50a2` |
| Relatório por ciclo de pagamento, mantendo os atalhos "Dia N" (ciclo até a véspera; abre no ciclo mais recente com lançamentos) | `ce5c75c`, `76e7234` |
| Cartão "Projeção do mês" removido da Visão geral | `f748a66` |
| Novo lançamento como painel; aba Lançar removida; dica "use o mesmo texto…" removida | `c4b1dd2` |
| Lançamento exige atalho OU detalhe (desde 28/11/2026, só em despesa) | `ea7b528` |
| App só em português e inglês | `fbb21e8` |
| Rodapé da Landing só com o essencial (idioma e tema só no topo) | `9090169` |
| Menores de 18 podem usar (menores de 12 com conta criada e acompanhada por responsável) | — |
| CPF, telefone, nascimento e foto opcionais; foto sem Firebase Storage | — |
| Sem simulador, sem atalhos prontos, sem seletor de idioma na Política, sem destaque no "Legal", sem nome pessoal na Política, sem etiqueta "Grátis · sem cartão" | — |
| Textos da Landing sobre dados só repetem o que a Política afirma | — |
| Não mudar cores, fontes ou logo sem o dono pedir | — |

---

## Já prontos (conferidos no código e no git log)

| Item | Commit |
|---|---|
| Landing em blocos; login em 2 colunas com falcão e a frase de efeito | `071da5d` |
| Menu da conta sem destaque no "Legal"; Política sem seletor de idioma e com "Voltar" maior | `8254e44`, `65baaaf` |
| Rodapé da Landing só com o essencial; sombra e elevação nos cartões | `9090169` |
| Arquivos sem uso removidos; cópia das regras v4 em `firestore.rules` | `d9856f5` |
| Leitura de valor (`parseValor`): "1.000,50" certo, entradas inválidas recusadas, `npm run test:valor` | `c1b79f1` |
| Bloco único de classificação ("Do que foi esse lançamento?") | `ea7b528` |
| Cabeçalho padrão `PageHeader` alinhado aos cartões | `df59ca5` |
| Painel de novo lançamento | `c4b1dd2` |
| Só PT e EN; gráfico de 6 meses com tooltip, saldo e mês atual | `fbb21e8` |
| Visão geral sem Projeção; categorias e gráfico lado a lado | `f748a66` |
| Telas vazias (boas-vindas, mês vazio, Histórico, busca, Relatório) | `e531972` |
| Acabamento (Relatório, painel, login, plural, contêiner, títulos de cartão, Histórico) | `8310e97` |
| Ordem das listas (data e `criadoEm`), ciclo até a véspera, datas locais, logo para a Visão geral, foco só no teclado | `ce5c75c` |
| Relatório: setas entre ciclos e dia de pagamento em `falc:diaPagamento` | `3386168` |
| Relatório: atalho, setas, campos e "Período:" com o mesmo intervalo | `6552009` |
| Passada de qualidade no celular (375/320) e no tema escuro | `9dee261` |
| Fechamento: card "Veja" sem projeção, 8º recurso, Relatório no ciclo útil, erro de carga, aviso offline, salvar offline, feedback no menu | `76e7234` |
| `--color-neutral-600` do escuro AA; "Plano gratuito" retirado | `afa50a2` |
| **Troca da fonte dos títulos para Newsreader** (`@fontsource-variable/newsreader`, só latin com opsz, peso 500, `font-optical-sizing: auto`, `letter-spacing -0.01em`, token único `--font-display`, `lining-nums` nos valores). Motivo: o "j" e o "f" da Fraunces incomodavam o dono. Conferido no código e no git log: nenhuma referência à Fraunces em `src/`, `index.html` ou `package.json`. Para voltar: `git revert ff202ff` | `ff202ff` |
| **Categorias próprias para receita** (`src/categorias.js`): Mesada, Salário, Renda extra, Presente, Rendimentos, Outros (PT/EN), cores = apelidos das cores de categoria já existentes. No painel, trocar Despesa/Receita troca a lista, volta a categoria para a padrão do tipo (Alimentação / Mesada) e limpa o atalho; trava extra ao salvar. Receita antiga com categoria de despesa continua com o rótulo e a cor dela; chave desconhecida mostra o texto guardado em cor neutra (Histórico, busca, Relatório, PDF, CSV). "Outros" de receita é a chave `outros_receita`. Sem migração e sem mudar regras (a v4 só limita `cat` a 30 caracteres) | "Categorias próprias para receita" |
| **Receita sem classificação obrigatória**: em Receita o bloco vira "Detalhe (opcional)" / "Detail (optional)" com a ajuda "Escolha um atalho ou escreva um detalhe, se quiser." e exemplo "Ex.: estágio de novembro"; salvar nunca é bloqueado e nenhum erro de classificação aparece. Sem atalho nem detalhe, `desc` = nome da categoria no idioma atual (fica gravado assim; trocar o idioma depois não muda esse texto). Despesa sem mudança. Atalhos de receita continuam só os criados pelo usuário. Sem mudar regras | "{T}" |
