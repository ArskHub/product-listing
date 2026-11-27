import Link from "next/link";
import type { ReactNode } from "react";
import type { CatalogFilters } from "@/types/product";
import { getPageItems } from "@/lib/pagination";
import { buildCatalogHref } from "@/lib/search-params";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/icons";

interface PaginationProps {
  filters: CatalogFilters;
  totalPages: number;
}

const itemBase =
  "inline-flex size-10 items-center justify-center rounded-lg border text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

export function Pagination({ filters, totalPages }: PaginationProps) {
  if (totalPages <= 1) return null;

  const { page } = filters;
  // Pagination keeps the active category and search query.
  const hrefFor = (target: number) => buildCatalogHref({ ...filters, page: target });

  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2">
      <PageArrow href={page > 1 ? hrefFor(page - 1) : null} label="Previous page">
        <ChevronLeftIcon className="size-4" />
      </PageArrow>

      {/* Page numbers with ellipses on tablet/desktop. */}
      <ul className="hidden items-center gap-2 sm:flex">
        {getPageItems(page, totalPages).map((item) =>
          typeof item === "number" ? (
            <li key={item}>
              <Link
                href={hrefFor(item)}
                aria-current={item === page ? "page" : undefined}
                aria-label={`Page ${item}`}
                className={`${itemBase} ${
                  item === page
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {item}
              </Link>
            </li>
          ) : (
            <li key={item} className="px-1 text-slate-400" aria-hidden="true">
              …
            </li>
          ),
        )}
      </ul>

      {/* Compact indicator on phones. */}
      <p className="px-3 text-sm text-slate-600 sm:hidden">
        Page <span className="font-semibold text-slate-900">{page}</span> of {totalPages}
      </p>

      <PageArrow href={page < totalPages ? hrefFor(page + 1) : null} label="Next page">
        <ChevronRightIcon className="size-4" />
      </PageArrow>
    </nav>
  );
}

function PageArrow({ href, label, children }: { href: string | null; label: string; children: ReactNode }) {
  if (!href) {
    return (
      <span
        aria-disabled="true"
        aria-label={label}
        className={`${itemBase} cursor-not-allowed border-slate-200 bg-white text-slate-300`}
      >
        {children}
      </span>
    );
  }
  return (
    <Link href={href} aria-label={label} className={`${itemBase} border-slate-200 bg-white text-slate-700 hover:bg-slate-50`}>
      {children}
    </Link>
  );
}
