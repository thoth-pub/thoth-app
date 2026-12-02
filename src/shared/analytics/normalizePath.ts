const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const NUMERIC = /^\d+$/;

/**
 * A route path with every record identifier replaced by `:id`, so reports group by page and never carry a record.
 * Only the path is kept: a query string can hold a search term or a filter value, which is never sent.
 */
export const normalizePath = (pathname: string): string =>
  pathname
    .split('?')[0]
    .split('#')[0]
    .split('/')
    .map((segment) => (UUID.test(segment) || NUMERIC.test(segment) ? ':id' : segment))
    .join('/');
