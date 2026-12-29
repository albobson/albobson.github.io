import type publications from '../data/publications.json';
import { url } from './url';

type Publication = (typeof publications)[number];

/**
 * Where a publication's title should link: prefer an explicit paper URL,
 * fall back to its DOI, then to the on-site detail page.
 */
export function pubLink(p: Publication): string {
  if (p.url) return p.url;
  if (p.doi) return `https://doi.org/${p.doi}`;
  return url(`/publications/${p.slug}/`);
}

/** True when pubLink() points off-site (so it should open in a new tab). */
export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}
