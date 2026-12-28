import { getCollection, type CollectionEntry } from 'astro:content';
import { ui, type Locale } from '../i18n/ui';

export type WorkEntry = CollectionEntry<'works'>;
export type Discipline = WorkEntry['data']['discipline'];
export type StageMode = WorkEntry['data']['stage']['mode'];

export async function getWorks(locale: Locale): Promise<WorkEntry[]> {
  const entries = await getCollection('works', (entry) => entry.data.locale === locale);
  return entries.sort((a, b) => a.data.number.localeCompare(b.data.number));
}

/** The home sequence and the four portals share the same representatives. */
export async function getFeaturedWorks(locale: Locale): Promise<WorkEntry[]> {
  // Two works can share a discipline. The four gates follow exhibition numbers.
  const works = (await getWorks(locale)).filter(({ data }) => data.featured);
  if (works.length !== 4 || works.some(({ data }, i) => data.number !== String(i + 1).padStart(2, '0'))) {
    throw new Error('Expected four featured ' + locale + ' works numbered 01–04');
  }
  return works;
}

export async function getWork(locale: Locale, slug: string): Promise<WorkEntry | undefined> {
  const entries = await getCollection('works', (entry) => entry.data.locale === locale && entry.data.slug === slug);
  return entries[0];
}

export function disciplineMeta(locale: Locale, discipline: Discipline) {
  return ui[locale].disciplines[discipline];
}

/** Stage mode → the meta label shown on cards and detail pages. */
export function stageLabel(mode: StageMode): string {
  return mode.toUpperCase().replace('-', '-');
}
