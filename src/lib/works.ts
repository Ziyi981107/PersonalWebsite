import { getCollection, type CollectionEntry } from 'astro:content';
import { ui, type Locale } from '../i18n/ui';

export type WorkEntry = CollectionEntry<'works'>;
export type Discipline = WorkEntry['data']['discipline'];
export type StageMode = WorkEntry['data']['stage']['mode'];

export async function getWorks(locale: Locale): Promise<WorkEntry[]> {
  const entries = await getCollection('works', (entry) => entry.data.locale === locale);
  entries.sort((a, b) => a.data.number.localeCompare(b.data.number));
  if (entries.length !== 6 || entries.some(({ data }, i) => data.number !== String(i + 1).padStart(2, '0'))) {
    throw new Error('Expected six ' + locale + ' works numbered 01–06');
  }
  return entries;
}

/** The frozen Portal Room has one gate per discipline, in exhibition order. */
export async function getFeaturedWorks(locale: Locale): Promise<WorkEntry[]> {
  const works = await getWorks(locale);
  return Object.keys(ui[locale].disciplines).map(discipline => {
    const first = works.find(({ data }) => data.featured && data.discipline === discipline);
    if (!first) throw new Error('Missing portal for ' + locale + '/' + discipline);
    return first;
  });
}

export function workDate({ year, locale }: WorkEntry['data']) {
  return year === 'Archive' && locale === 'zh' ? '作品档案' : year;
}

export async function getWork(locale: Locale, slug: string): Promise<WorkEntry | undefined> {
  const entries = await getCollection('works', (entry) => entry.data.locale === locale && entry.data.slug === slug);
  return entries[0];
}

export function disciplineMeta(locale: Locale, discipline: Discipline) {
  return ui[locale].disciplines[discipline];
}

/** Describe the interaction on each card without changing project metadata. */
export function workAction(data: WorkEntry['data'], locale: Locale) {
  const actions: Record<string, [string, string]> = {
    parasitism: ['Unpack the volumes', '拆看体块'],
    'dark-journey': ['Inspect the silhouettes', '查看剪影'],
    venus: ['Trace a contour', '追踪等值线'],
    'hex-i-lience': ['Turn the timber joint', '拆装木榫'],
    shot: ['Try the remote', '试控摆锤'],
    'the-emergence': ['Compare routes', '对照路线'],
  };
  return actions[data.slug]?.[locale === 'en' ? 0 : 1] ?? stageLabel(data.stage.mode, locale);
}

/** Stage mode → the fallback label on cards and the label on detail pages. */
export function stageLabel(mode: StageMode, locale: Locale): string {
  const labels = {
    'immersive-3d': ['3D viewer', '三维视图'],
    'plate-compare': ['Drawing study', '图纸研读'],
    'algorithm-lab': ['Algorithm lab', '算法实验室'],
    'hardware-showcase': ['Hardware study', '实体研究'],
    'system-blueprint': ['System blueprint', '系统蓝图'],
  };
  return labels[mode][locale === 'en' ? 0 : 1];
}
