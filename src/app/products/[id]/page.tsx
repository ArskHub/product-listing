import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProduct } from "@/lib/api/products";
import { ProductDetail } from "@/components/product/product-detail";
import { ProductDetailSkeleton } from "@/components/product/product-detail-skeleton";

/** Returns a positive integer id, or null for anything else ("abc", "1.5", "-3"). */
function parseProductId(raw: string): number | null {
  if (!/^\d+$/.test(raw)) return null;
  const id = Number(raw);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

export async function generateMetadata({ params }: PageProps<"/products/[id]">): Promise<Metadata> {
  const id = parseProductId((await params).id);
  // Same cached call as the page body, so this doesn't trigger a second request.
  const product = id ? await getProduct(id).catch(() => null) : null;
  if (!product) return { title: "Product not found" };
  return {
    title: product.title,
    description: product.description,
    openGraph: { images: [product.thumbnail] },
  };
}

async function ProductContent({ params }: { params: PageProps<"/products/[id]">["params"] }) {
  const id = parseProductId((await params).id);
  if (!id) notFound();

  const product = await getProduct(id);
  if (!product) notFound();

  return <ProductDetail product={product} />;
}

export default function ProductPage({ params }: PageProps<"/products/[id]">) {
  return (
    <Suspense fallback={<ProductDetailSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}
