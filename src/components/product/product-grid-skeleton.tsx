import { PAGE_SIZE } from "@/lib/api/products";
import { Skeleton } from "@/components/ui/skeleton";
import { ProductGridLayout } from "./product-grid";

export function ProductGridSkeleton({ count = PAGE_SIZE }: { count?: number }) {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Loading products…</span>
      <Skeleton className="mb-4 h-5 w-48" />
      <ProductGridLayout>
        {Array.from({ length: count }, (_, i) => (
          <li key={i} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <Skeleton className="aspect-[4/3] rounded-none" />
            <div className="space-y-2.5 p-4">
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="h-3 w-1/3" />
              <div className="flex justify-between pt-3">
                <Skeleton className="h-5 w-16" />
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
              <Skeleton className="h-4 w-20" />
            </div>
          </li>
        ))}
      </ProductGridLayout>
    </div>
  );
}
