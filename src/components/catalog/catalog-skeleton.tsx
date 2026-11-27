import { ProductGridSkeleton } from "@/components/product/product-grid-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

const CHIP_WIDTHS = ["w-12", "w-20", "w-24", "w-22", "w-28", "w-24", "w-32", "w-20"];

/** Shown in the static shell while the URL filters and categories resolve. */
export function CatalogSkeleton() {
  return (
    <>
      <div className="mb-6 flex gap-2 overflow-hidden pb-2" aria-hidden="true">
        {CHIP_WIDTHS.map((width, i) => (
          <Skeleton key={i} className={`h-9 shrink-0 rounded-full ${width}`} />
        ))}
      </div>
      <ProductGridSkeleton />
    </>
  );
}
