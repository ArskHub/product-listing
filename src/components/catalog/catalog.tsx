import { Suspense } from "react";
import type { Category } from "@/types/product";
import { getCategories } from "@/lib/api/products";
import { formatCategory } from "@/lib/format";
import { filtersKey, parseCatalogFilters } from "@/lib/search-params";
import { ProductGridSkeleton } from "@/components/product/product-grid-skeleton";
import { CategoryChips } from "./category-chips";
import { ProductResults } from "./product-results";
import { ResultsErrorBoundary } from "./results-error-boundary";

interface CatalogProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function Catalog({ searchParams }: CatalogProps) {
  const filters = parseCatalogFilters(await searchParams);

  // A failed categories request shouldn't take down the whole page:
  // fall back to "All" only and keep listing/search working.
  let categories: Category[] = [];
  let categoriesFailed = false;
  try {
    categories = await getCategories();
  } catch {
    categoriesFailed = true;
  }

  const categoryName = filters.category
    ? (categories.find((c) => c.slug === filters.category)?.name ?? formatCategory(filters.category))
    : null;

  // Changing this key remounts the results boundary, so the skeleton shows
  // immediately and results from previous filters are never displayed.
  const resultsKey = filtersKey(filters);

  return (
    <>
      <div className="mb-6">
        <CategoryChips
          categories={categories}
          activeCategory={filters.category}
          query={filters.query}
          failed={categoriesFailed}
        />
      </div>

      <section aria-label="Product results">
        <ResultsErrorBoundary key={resultsKey}>
          <Suspense key={resultsKey} fallback={<ProductGridSkeleton />}>
            <ProductResults filters={filters} categoryName={categoryName} />
          </Suspense>
        </ResultsErrorBoundary>
      </section>
    </>
  );
}
