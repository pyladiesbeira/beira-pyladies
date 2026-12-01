import { getCollection, type CollectionEntry } from 'astro:content';
import { excludeDrafts } from './published';

export type EventEntry = CollectionEntry<'events'>;

const DAY_MS = 24 * 60 * 60 * 1000;

export async function getEvents(): Promise<EventEntry[]> {
  return excludeDrafts(await getCollection('events')).sort(
    (a, b) => a.data.date.getTime() - b.data.date.getTime(),
  );
}

export function eventEndsAt(event: EventEntry): number {
  return event.data.date.getTime() + DAY_MS;
}

export async function getUpcomingEvents(now = Date.now()): Promise<EventEntry[]> {
  return (await getEvents()).filter((event) => eventEndsAt(event) > now);
}

export function eventSummary(event: EventEntry, maxLength = 160): string {
  if (event.data.summary) return event.data.summary;

  const text = (event.body ?? '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (text.length <= maxLength) return text;
  return `${text.slice(0, text.lastIndexOf(' ', maxLength))}…`;
}

export function eventSlug(event: EventEntry): string {
  return event.id.replace(/\.(md|mdx)$/, '');
}
