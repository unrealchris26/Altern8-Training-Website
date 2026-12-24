// Listing pages for Free Recipes and the Blog: page 1 has the newest item as
// the featured card plus a grid; later pages are grid only. Page 1 lives at
// `base`, later pages at `${base}/page/N` (the live site's URLs).

export function paging<T>(items: readonly T[], base: string, gridPerPage: number) {
  const firstPage = 1 + gridPerPage;
  const totalPages = () => 1 + Math.ceil(Math.max(0, items.length - firstPage) / gridPerPage);
  const pageHref = (page: number) => (page === 1 ? base : `${base}/page/${page}`);
  const forPage = (page: number): { featured?: T; grid: readonly T[] } => {
    if (page === 1) return { featured: items[0], grid: items.slice(1, firstPage) };
    const start = firstPage + (page - 2) * gridPerPage;
    return { grid: items.slice(start, start + gridPerPage) };
  };
  return { totalPages, pageHref, forPage };
}

/** Up to `count` other items: the ones after this one, then from the top. */
export function others<T>(items: readonly T[], item: T, count = 3): T[] {
  const i = items.indexOf(item);
  return [...items.slice(i + 1), ...items.slice(0, Math.max(0, i))].slice(0, count);
}

/** Page number from a URL segment: "2" → 2, anything else → NaN. */
export const parsePage = (raw: string) => (/^[1-9]\d*$/.test(raw) ? Number(raw) : NaN);
