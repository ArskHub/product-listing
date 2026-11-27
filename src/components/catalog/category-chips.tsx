import Link from "next/link";
import type { Category } from "@/types/product";
import { buildCatalogHref } from "@/lib/search-params";
import { ScrollActiveIntoView } from "./scroll-active-into-view";

interface CategoryChipsProps {
  categories: Category[];
  activeCategory: string | null;
  query: string;
  failed?: boolean;
}

/**
 * Category filter as a row of pills. Plain links, so filtering works without
 * JS and every filtered view has a shareable URL. The row scrolls
 * horizontally on small screens and wraps on large ones.
 */
export function CategoryChips({ categories, activeCategory, query, failed }: CategoryChipsProps) {
  const items = [{ slug: null, name: "All" }, ...categories];

  return (
    <nav aria-label="Product categories" className="-mx-4 sm:-mx-6 lg:mx-0">
      <ScrollActiveIntoView className="flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:px-6 lg:flex-wrap lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
        {items.map(({ slug, name }) => {
          const active = slug === activeCategory;
          return (
            <Link
              key={slug ?? "all"}
              // Changing the category always resets pagination; the search query is kept.
              href={buildCatalogHref({ query, category: slug, page: 1 })}
              aria-current={active ? "page" : undefined}
              scroll={false}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                active ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {name}
            </Link>
          );
        })}
      </ScrollActiveIntoView>
      {failed && (
        <p className="mt-1 px-4 text-xs text-rose-600 sm:px-6 lg:px-0">
          Categories couldn&apos;t be loaded. Refresh the page to try again.
        </p>
      )}
    </nav>
  );
}
