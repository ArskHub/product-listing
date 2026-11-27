const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function formatPrice(value: number): string {
  return currencyFormatter.format(value);
}

/** DummyJSON prices are already discounted; derive the pre-discount price. */
export function getOriginalPrice(price: number, discountPercentage?: number): number | null {
  if (!discountPercentage || discountPercentage <= 0 || discountPercentage >= 100) return null;
  return price / (1 - discountPercentage / 100);
}

/** "home-decoration" -> "Home Decoration" */
export function formatCategory(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
