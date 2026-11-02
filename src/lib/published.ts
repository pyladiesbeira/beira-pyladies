type WithDraft = { data: { draft?: boolean } };

/**
 * Em desenvolvimento os rascunhos aparecem no site; no build de producao
 * so entram entradas publicadas. Assim o painel /admin pode gravar rascunhos
 * sem que eles vazem para o site publicado.
 */
export function isPublished(entry: WithDraft) {
  return import.meta.env.DEV || !entry.data.draft;
}

export function excludeDrafts<T extends WithDraft>(entries: T[]) {
  return entries.filter(isPublished);
}
