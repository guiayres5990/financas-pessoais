// Categorias do FALC. Em transacoes.cat e subcategorias.cat fica sempre a CHAVE interna
// (ex.: "alimentacao", "salario"), nunca o texto traduzido: trocar o idioma só muda o rótulo.
// Não renomear chaves existentes (os lançamentos antigos continuam usando a chave antiga).

// Despesas (lista original; a ordem é a do seletor).
export const CATS_BASE = [
  { id: "moradia",     cor: "var(--cat-moradia)" },
  { id: "alimentacao", cor: "var(--cat-alimentacao)" },
  { id: "transporte",  cor: "var(--cat-transporte)" },
  { id: "lazer",       cor: "var(--cat-lazer)" },
  { id: "saude",       cor: "var(--cat-saude)" },
  { id: "educacao",    cor: "var(--cat-educacao)" },
  { id: "outros",      cor: "var(--cat-outros)" },
];

// Receitas (lista própria, 28/11/2026). "outros_receita" aparece como "Outros", mas é uma
// chave diferente da "outros" de despesa, para os dois tipos nunca se misturarem.
export const CATS_RECEITA = [
  { id: "mesada",         cor: "var(--cat-mesada)" },
  { id: "salario",        cor: "var(--cat-salario)" },
  { id: "renda_extra",    cor: "var(--cat-renda-extra)" },
  { id: "presente",       cor: "var(--cat-presente)" },
  { id: "rendimentos",    cor: "var(--cat-rendimentos)" },
  { id: "outros_receita", cor: "var(--cat-outros-receita)" },
];

// Categoria que o painel usa ao abrir e ao trocar Despesa/Receita.
export const CAT_PADRAO = { despesa: "alimentacao", receita: "mesada" };

// Cor de uma categoria que o app não conhece (valor antigo ou estranho no banco).
export const CAT_COR_NEUTRA = "var(--color-neutral-500)";

const TODAS = [...CATS_BASE, ...CATS_RECEITA];

export const catsDoTipo = tipo => (tipo === "receita" ? CATS_RECEITA : CATS_BASE);
export const catValidaNoTipo = (id, tipo) => catsDoTipo(tipo).some(c => c.id === id);

// Rótulo e cor de qualquer categoria guardada: de despesa, de receita ou desconhecida.
// Uma receita antiga com categoria de despesa (ex.: "alimentacao") continua com o rótulo e a cor
// dessa categoria. Uma chave desconhecida mostra o próprio texto guardado, em cor neutra.
export function infoCategoria(id, t) {
  const c = TODAS.find(x => x.id === id);
  if (c) return { id, cor: c.cor, label: (t && t[c.id]) || c.id, conhecida: true };
  const txt = typeof id === "string" ? id.trim() : "";
  return { id, cor: CAT_COR_NEUTRA, label: txt || "—", conhecida: false };
}
