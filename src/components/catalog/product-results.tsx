import type { CatalogFilters } from "@/types/product";
import { getProducts } from "@/lib/api/products";
import { buildCatalogHref } from "@/lib/search-params";
import { ProductGrid } from "@/components/product/product-grid";
import { ButtonLink } from "@/components/ui/button";
import { PackageIcon } from "@/components/ui/icons";
import { StateMessage } from "@/components/ui/state-message";
import { Pagination } from "./pagination";

interface ProductResultsProps {
  filters: CatalogFilters;
  categoryName: string | null;
}

export async function ProductResults({ filters, categoryName }: ProductResultsProps) {
  const { products, total, page, pageSize, totalPages } = await getProducts(filters);
  const hasFilters = Boolean(filters.query || filters.category);

  if (total === 0) {
    return (
      <StateMessage
        icon={<PackageIcon className="size-6" />}
        title="No products found"
        description={
          <>
            We couldn&apos;t find anything
            {filters.query && (
              <>
                {" "}
                matching <strong className="text-slate-900">&ldquo;{filters.query}&rdquo;</strong>
              </>
            )}
            {categoryName && (
              <>
                {" "}
                in <strong className="text-slate-900">{categoryName}</strong>
              </>
            )}
            . Try a different keyword or category.
          </>
        }
        action={
          <>
            {filters.query && filters.category && (
              <ButtonLink variant="secondary" href={buildCatalogHref({ query: filters.query })}>
                Search all categories
              </ButtonLink>
            )}
            {hasFilters && <ButtonLink href="/">Clear filters</ButtonLink>}
          </>
        }
      />
    );
  }

  if (page > totalPages) {
    return (
      <StateMessage
        icon={<PackageIcon className="size-6" />}
        title="This page doesn't exist"
        description={`There are only ${totalPages} page${totalPages === 1 ? "" : "s"} of results.`}
        action={<ButtonLink href={buildCatalogHref({ ...filters, page: 1 })}>Go to first page</ButtonLink>}
      />
    );
  }

  const from = (page - 1) * pageSize + 1;
  const to = from + products.length - 1;

  return (
    <>
      <p className="mb-4 text-sm text-slate-600" aria-live="polite">
        Showing <span className="font-medium text-slate-900">{from}–{to}</span> of{" "}
        <span className="font-medium text-slate-900">{total}</span> product{total === 1 ? "" : "s"}
        {filters.query && (
          <>
            {" "}
            for <span className="font-medium text-slate-900">&ldquo;{filters.query}&rdquo;</span>
          </>
        )}
        {categoryName && (
          <>
            {" "}
            in <span className="font-medium text-slate-900">{categoryName}</span>
          </>
        )}
      </p>
      <ProductGrid products={products} />
      <Pagination filters={filters} totalPages={totalPages} />
    </>
  );
}
