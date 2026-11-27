import { Suspense } from "react";
import { Catalog } from "@/components/catalog/catalog";
import { CatalogSkeleton } from "@/components/catalog/catalog-skeleton";

export default function HomePage({ searchParams }: PageProps<"/">) {
  return (
    <>
      <div className="mb-6 sm:mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Our Products</h1>
        <p className="mt-2 text-base text-slate-600 sm:text-lg">Discover great products at amazing prices</p>
      </div>

      {/* The heading above is part of the static shell; everything that depends
          on the URL (filters, results) streams in behind this boundary. */}
      <Suspense fallback={<CatalogSkeleton />}>
        <Catalog searchParams={searchParams} />
      </Suspense>
    </>
  );
}
