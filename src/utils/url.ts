// The site may be served from a sub-path (e.g. /github_website/ on GitHub
// Pages). Build every internal link with url() so it works either way.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix a root-relative path ("/foo/") with the site's base path. */
export function url(path: string): string {
  if (/^[a-z][a-z0-9+.-]*:/i.test(path) || path.startsWith('#')) return path;
  return BASE + (path.startsWith('/') ? path : `/${path}`);
}

/** True when `pathname` is the site's home page. */
export function isHome(pathname: string): boolean {
  return pathname.replace(/\/$/, '') === BASE;
}
