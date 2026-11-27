export interface ProductReview {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
}

export interface ProductDimensions {
  width: number;
  height: number;
  depth: number;
}

/** Full product shape returned by `GET /products/{id}`. */
export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage?: number;
  rating?: number;
  stock: number;
  tags?: string[];
  brand?: string;
  sku?: string;
  weight?: number;
  dimensions?: ProductDimensions;
  warrantyInformation?: string;
  shippingInformation?: string;
  availabilityStatus?: string;
  reviews?: ProductReview[];
  returnPolicy?: string;
  minimumOrderQuantity?: number;
  images: string[];
  thumbnail: string;
}

/** Subset of fields needed to render a product card in the listing. */
export type ProductSummary = Pick<
  Product,
  | "id"
  | "title"
  | "category"
  | "price"
  | "discountPercentage"
  | "rating"
  | "thumbnail"
  | "brand"
  | "stock"
> & {
  reviewCount: number;
};

export interface PaginatedResponse<T> {
  products: T[];
  total: number;
  skip: number;
  limit: number;
}

export interface Category {
  slug: string;
  name: string;
  url: string;
}

/** Filters that drive the product listing; parsed from the URL. */
export interface CatalogFilters {
  query: string;
  category: string | null;
  page: number;
}

export interface ProductPage {
  products: ProductSummary[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
