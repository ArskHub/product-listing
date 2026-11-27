import { cacheLife } from "next/cache";
import type {
  CatalogFilters,
  Category,
  PaginatedResponse,
  Product,
  ProductPage,
  ProductSummary,
} from "@/types/product";
import { ApiError, buildApiUrl, fetchJson } from "./client";

export const PAGE_SIZE = 12;

/** Only request the fields a product card needs to keep payloads small. */
const SUMMARY_FIELDS = [
  "id",
  "title",
  "category",
  "price",
  "discountPercentage",
  "rating",
  "thumbnail",
  "brand",
  "stock",
  "reviews",
].join(",");

/** Raw list item as returned with `select=SUMMARY_FIELDS` (+ search-only fields). */
type RawListProduct = Omit<ProductSummary, "reviewCount"> &
  Partial<Pick<Product, "reviews" | "description" | "tags">>;

/**
 * All requests below are wrapped in `'use cache'`, so identical requests
 * (same filters + page) are deduplicated within a render and reused across
 * requests. Failed requests throw and are never cached.
 */

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("days");
  return fetchJson<Category[]>(buildApiUrl("/products/categories"));
}

export async function getProduct(id: number): Promise<Product | null> {
  "use cache";
  cacheLife("hours");
  try {
    return await fetchJson<Product>(buildApiUrl(`/products/${id}`));
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

/**
 * Normalises a raw list item into the card shape: keeps only card fields and
 * replaces the full reviews array with a count.
 */
function toSummary(product: RawListProduct): ProductSummary {
  const { id, title, category, price, discountPercentage, rating, thumbnail, brand, stock, reviews } = product;
  return {
    id,
    title,
    category,
    price,
    discountPercentage,
    rating,
    thumbnail,
    brand,
    stock,
    reviewCount: reviews?.length ?? 0,
  };
}

async function getProductList(path: string, query: Record<string, string | number>) {
  "use cache";
  cacheLife("hours");
  const response = await fetchJson<PaginatedResponse<RawListProduct>>(buildApiUrl(path, query));
  return { total: response.total, products: response.products.map(toSummary) };
}

/**
 * DummyJSON has no endpoint that combines a category with a search query,
 * so for that case we load the (small) category once and filter it on the
 * server, then paginate the result ourselves.
 */
async function searchWithinCategory(category: string, query: string): Promise<ProductSummary[]> {
  "use cache";
  cacheLife("hours");
  const { products } = await fetchJson<PaginatedResponse<RawListProduct>>(
    buildApiUrl(`/products/category/${encodeURIComponent(category)}`, {
      limit: 0,
      select: `${SUMMARY_FIELDS},description,tags`,
    }),
  );

  const needle = query.toLowerCase();
  return products
    .filter((product) =>
      [product.title, product.description, product.brand, ...(product.tags ?? [])].some((field) =>
        field?.toLowerCase().includes(needle),
      ),
    )
    .map(toSummary);
}

export async function getProducts({ query, category, page }: CatalogFilters): Promise<ProductPage> {
  const skip = (page - 1) * PAGE_SIZE;
  let products: ProductSummary[];
  let total: number;

  if (category && query) {
    const matches = await searchWithinCategory(category, query);
    total = matches.length;
    products = matches.slice(skip, skip + PAGE_SIZE);
  } else {
    const pagination = { limit: PAGE_SIZE, skip, select: SUMMARY_FIELDS };
    const response = category
      ? await getProductList(`/products/category/${encodeURIComponent(category)}`, pagination)
      : query
        ? await getProductList("/products/search", { ...pagination, q: query })
        : await getProductList("/products", pagination);
    products = response.products;
    total = response.total;
  }

  return {
    products,
    total,
    page,
    pageSize: PAGE_SIZE,
    totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
  };
}
