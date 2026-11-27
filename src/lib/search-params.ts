import type { CatalogFilters } from "@/types/product";

type RawSearchParams = Record<string, string | string[] | undefined>;

const MAX_QUERY_LENGTH = 100;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/** Turns untrusted URL search params into validated catalog filters. */
export function parseCatalogFilters(searchParams: RawSearchParams): CatalogFilters {
  const query = (first(searchParams.q) ?? "").trim().slice(0, MAX_QUERY_LENGTH);
  const category = first(searchParams.category)?.trim() || null;
  const parsedPage = Number.parseInt(first(searchParams.page) ?? "", 10);
  const page = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  return { query, category, page };
}

/**
 * Builds a listing URL from filters. Defaults (empty query, no category,
 * page 1) are omitted to keep URLs short and canonical.
 */
export function buildCatalogHref(filters: Partial<CatalogFilters>): string {
  const params = new URLSearchParams();
  if (filters.query) params.set("q", filters.query);
  if (filters.category) params.set("category", filters.category);
  if (filters.page && filters.page > 1) params.set("page", String(filters.page));

  const search = params.toString();
  return search ? `/?${search}` : "/";
}

/** Stable key that changes whenever the listing's inputs change. */
export function filtersKey({ query, category, page }: CatalogFilters): string {
  return `${query}|${category ?? ""}|${page}`;
}
