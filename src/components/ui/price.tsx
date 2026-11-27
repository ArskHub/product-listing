import { formatPrice, getOriginalPrice } from "@/lib/format";

interface PriceProps {
  price: number;
  discountPercentage?: number;
  size?: "md" | "lg";
}

export function Price({ price, discountPercentage, size = "md" }: PriceProps) {
  const original = getOriginalPrice(price, discountPercentage);

  return (
    <div className="flex flex-wrap items-baseline gap-x-2">
      <span className={`font-bold text-slate-900 ${size === "lg" ? "text-4xl" : "text-lg"}`}>
        {formatPrice(price)}
      </span>
      {original !== null && (
        <span className={`text-slate-500 line-through ${size === "lg" ? "text-xl" : "text-sm"}`}>
          <span className="sr-only">Original price: </span>
          {formatPrice(original)}
        </span>
      )}
    </div>
  );
}

/** "23% OFF" pill. Hidden when there's no meaningful discount. */
export function DiscountBadge({ value, size = "sm", className = "" }: { value?: number; size?: "sm" | "md"; className?: string }) {
  if (!value || Math.round(value) <= 0) return null;
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full bg-rose-50 font-medium text-rose-600 ring-1 ring-rose-100 ${
        size === "md" ? "px-3.5 py-1.5 text-sm" : "px-2.5 py-1 text-xs"
      } ${className}`}
    >
      {Math.round(value)}% OFF
    </span>
  );
}
