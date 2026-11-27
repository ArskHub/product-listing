import { Skeleton } from "@/components/ui/skeleton";

export function ProductDetailSkeleton() {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Loading product…</span>
      <Skeleton className="mb-8 h-6 w-44" />
      <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
        <div className="space-y-4">
          <Skeleton className="aspect-square rounded-2xl" />
          <div className="flex gap-3">
            {Array.from({ length: 3 }, (_, i) => (
              <Skeleton key={i} className="size-18 rounded-lg sm:size-20" />
            ))}
          </div>
        </div>
        <div className="space-y-5">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-11 w-56" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
          <div className="space-y-4 border-t border-slate-200 pt-6">
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-5 w-56" />
            <Skeleton className="h-5 w-40" />
          </div>
          <Skeleton className="h-13 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}
