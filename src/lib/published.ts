type WithDraft = { data: { draft?: boolean } };

export function isPublished(entry: WithDraft) {
  return import.meta.env.DEV || !entry.data.draft;
}

export function excludeDrafts<T extends WithDraft>(entries: T[]) {
  return entries.filter(isPublished);
}
