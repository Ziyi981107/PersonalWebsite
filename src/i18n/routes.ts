import { DEFAULT_LOCALE, type Locale } from './ui';

const ZH_PREFIX = '/zh';

function getBasePrefix(): string {
  const raw = import.meta.env.BASE_URL || '/';
  const cleaned = raw.replace(/\/+$/, '');
  return cleaned === '' ? '' : cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

const BASE_PREFIX = getBasePrefix();

function stripBase(pathname: string): string {
  const p = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (!BASE_PREFIX) return p;
  if (p === BASE_PREFIX || p === `${BASE_PREFIX}/`) return '/';
  if (p.startsWith(`${BASE_PREFIX}/`)) return p.slice(BASE_PREFIX.length);
  return p;
}

function withBase(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return BASE_PREFIX ? `${BASE_PREFIX}${normalized}` : normalized;
}

function withTrailingSlash(path: string): string {
  if (path === '' || path === '/') return '/';
  const [pathname, hash = ''] = path.split('#');
  const [bare, query = ''] = (pathname ?? '').split('?');
  const normalized = bare!.endsWith('/') ? bare! : `${bare!}/`;
  return `${normalized}${query ? `?${query}` : ''}${hash ? `#${hash}` : ''}`;
}

/** Prefix a static public asset path with the configured Astro base URL. */
export function assetPath(path: string): string {
  return withBase(path);
}

/** Strip base prefix and a leading `/zh` segment, returning the locale-neutral path. */
export function stripLocale(pathname: string): string {
  const p = stripBase(pathname);
  if (p === ZH_PREFIX || p === `${ZH_PREFIX}/`) return '/';
  if (p.startsWith(`${ZH_PREFIX}/`)) return p.slice(ZH_PREFIX.length);
  return p;
}

/** Build a localized href from a locale-neutral path (`/`, `/works/`, `/works/slug/` …). */
export function localePath(locale: Locale, path: string): string {
  const neutral = withTrailingSlash(stripLocale(path));
  // Astro emits the root error document as 404.html even in directory builds.
  if (neutral === '/404/') return withBase(locale === 'en' ? '/404.html' : '/zh/404/');
  const localized = locale === DEFAULT_LOCALE ? neutral : `${ZH_PREFIX}${neutral === '/' ? '/' : neutral}`;
  return withBase(localized);
}

/** Same page, other language — preserves the current route context. */
export function switchLocalePath(pathname: string, next: Locale): string {
  return localePath(next, pathname);
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'zh' : 'en';
}

export function isActive(pathname: string, target: string): boolean {
  const a = withTrailingSlash(stripLocale(pathname));
  const b = withTrailingSlash(stripLocale(target));
  if (b === '/') return a === '/';
  return a === b || a.startsWith(b);
}

/** Works routes for a locale. */
export function workPath(locale: Locale, slug: string): string {
  return localePath(locale, `/works/${slug}/`);
}
