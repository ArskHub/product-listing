import Image from "next/image";
import Link from "next/link";
import type { ProductSummary } from "@/types/product";
import { formatCategory } from "@/lib/format";
import { DiscountBadge, Price } from "@/components/ui/price";
import { Rating } from "@/components/ui/rating";

interface ProductCardProps {
  product: ProductSummary;
  /** Load eagerly for cards that are likely above the fold. */
  eager?: boolean;
}

export function ProductCard({ product, eager = false }: ProductCardProps) {
  const outOfStock = product.stock <= 0;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-within:ring-2 focus-within:ring-blue-600">
      <div className="relative aspect-[4/3] bg-slate-100">
        <Image
          src={product.thumbnail}
          alt=""
          fill
          sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw"
          className="object-contain p-3 mix-blend-multiply transition duration-300 group-hover:scale-105"
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
        />
        {outOfStock && (
          <span className="absolute left-3 top-3 rounded-full bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-white">
            Out of stock
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="line-clamp-2 text-sm font-semibold text-slate-900 sm:text-base">
          {/* Stretched link: the whole card is clickable while only one link is announced. */}
          <Link href={`/products/${product.id}`} className="outline-none after:absolute after:inset-0">
            {product.title}
          </Link>
        </h3>
        <p className="mt-1 text-xs text-slate-500 sm:text-sm">{formatCategory(product.category)}</p>

        <div className="mt-auto pt-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Price price={product.price} discountPercentage={product.discountPercentage} />
            <DiscountBadge value={product.discountPercentage} />
          </div>
          <Rating value={product.rating} count={product.reviewCount} className="mt-1.5" />
        </div>
      </div>
    </article>
  );
}
