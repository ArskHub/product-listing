import Link from "next/link";
import type { ReactNode } from "react";
import type { Product } from "@/types/product";
import { formatCategory, formatDate } from "@/lib/format";
import { buildCatalogHref } from "@/lib/search-params";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { DiscountBadge, Price } from "@/components/ui/price";
import { Rating } from "@/components/ui/rating";
import { AddToCartButton } from "./add-to-cart-button";
import { ProductGallery } from "./product-gallery";

function StockStatus({ stock, status }: { stock: number; status?: string }) {
  const dot = stock <= 0 ? "bg-rose-500" : stock < 10 ? "bg-amber-500" : "bg-emerald-500";
  const label = stock <= 0 ? "No" : (status ?? "In Stock") === "Low Stock" ? "Low stock" : "Yes";

  return (
    <span className="inline-flex items-center gap-2">
      <span className={`size-2 rounded-full ${dot}`} aria-hidden="true" />
      {label}
      {stock > 0 && <span className="text-slate-500">({stock} available)</span>}
    </span>
  );
}

export function ProductDetail({ product }: { product: Product }) {
  const images = product.images.length > 0 ? product.images : [product.thumbnail];
  const reviewCount = product.reviews?.length ?? 0;

  const summary: [string, ReactNode][] = [
    ["Brand", product.brand ?? "—"],
    [
      "Category",
      <Link
        key="category"
        href={buildCatalogHref({ category: product.category })}
        className="text-blue-700 hover:underline"
      >
        {formatCategory(product.category)}
      </Link>,
    ],
    ["In Stock", <StockStatus key="stock" stock={product.stock} status={product.availabilityStatus} />],
  ];

  const specs: [string, string | undefined][] = [
    ["SKU", product.sku],
    ["Weight", product.weight ? `${product.weight} g` : undefined],
    [
      "Dimensions",
      product.dimensions
        ? `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth} cm`
        : undefined,
    ],
    [
      "Minimum order",
      product.minimumOrderQuantity
        ? `${product.minimumOrderQuantity} unit${product.minimumOrderQuantity === 1 ? "" : "s"}`
        : undefined,
    ],
    ["Warranty", product.warrantyInformation],
    ["Shipping", product.shippingInformation],
    ["Returns", product.returnPolicy],
  ];
  const visibleSpecs = specs.filter((spec): spec is [string, string] => Boolean(spec[1]));

  return (
    <article>
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-2 text-base font-medium text-slate-700 hover:text-slate-900"
      >
        <ArrowLeftIcon className="size-5" />
        Back to Products
      </Link>

      <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
        <ProductGallery images={images} title={product.title} />

        <div className="flex flex-col">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{product.title}</h1>
          <Rating
            value={product.rating}
            count={reviewCount}
            longCount
            className="mt-3 text-base"
          />

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Price price={product.price} discountPercentage={product.discountPercentage} size="lg" />
            <DiscountBadge value={product.discountPercentage} size="md" />
          </div>

          <p className="mt-6 text-base leading-relaxed text-slate-700">{product.description}</p>

          <dl className="mt-6 space-y-4 border-t border-slate-200 pt-6 text-base">
            {summary.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[7.5rem_1fr] gap-4">
                <dt className="text-slate-700">{label}</dt>
                <dd className="text-slate-900">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8">
            <AddToCartButton disabled={product.stock <= 0} />
          </div>
        </div>
      </div>

      <section aria-labelledby="details-heading" className="mt-14">
        <h2 id="details-heading" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Product Details
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700 sm:text-lg">{product.description}</p>

        {visibleSpecs.length > 0 && (
          <dl className="mt-6 grid gap-x-10 sm:grid-cols-2">
            {visibleSpecs.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-slate-200 py-3 text-sm">
                <dt className="text-slate-500">{label}</dt>
                <dd className="text-slate-900">{value}</dd>
              </div>
            ))}
          </dl>
        )}

        {product.tags && product.tags.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tags">
            {product.tags.map((tag) => (
              <li key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                #{tag}
              </li>
            ))}
          </ul>
        )}
      </section>

      {reviewCount > 0 && (
        <section aria-labelledby="reviews-heading" className="mt-14">
          <h2 id="reviews-heading" className="text-2xl font-bold tracking-tight text-slate-900">
            Customer Reviews <span className="font-medium text-slate-400">({reviewCount})</span>
          </h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {product.reviews!.map((review, index) => (
              <li
                key={`${review.reviewerName}-${index}`}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <Rating value={review.rating} variant="stars" />
                  <time dateTime={review.date} className="text-xs text-slate-500">
                    {formatDate(review.date)}
                  </time>
                </div>
                <p className="text-sm text-slate-700">{review.comment}</p>
                <p className="mt-3 text-xs font-medium text-slate-500">{review.reviewerName}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
