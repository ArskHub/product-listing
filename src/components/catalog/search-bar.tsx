"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { useDebouncedCallback } from "@/hooks/use-debounced-callback";
import { buildCatalogHref, parseCatalogFilters } from "@/lib/search-params";
import { SearchIcon, SpinnerIcon, XIcon } from "@/components/ui/icons";

const SEARCH_DEBOUNCE_MS = 400;

const inputClassName =
  "h-11 w-full rounded-full border border-transparent bg-slate-100 pl-11 pr-10 text-sm text-slate-900 placeholder:text-slate-500 transition-colors focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-600/10 [&::-webkit-search-cancel-button]:hidden";

/**
 * Header search. The URL (`?q=`) is the source of truth:
 * - On the listing page, typing updates the results live (debounced).
 * - On other pages (product detail), it only navigates on Enter, so the
 *   user isn't pulled away from the page mid-typing.
 */
export function SearchBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isListing = pathname === "/";
  const { query, category } = isListing
    ? parseCatalogFilters(Object.fromEntries(searchParams))
    : { query: "", category: null };

  const [isPending, startTransition] = useTransition();
  const [value, setValue] = useState(query);
  // The last query this component pushed to the URL, and the last URL query it
  // reconciled with. Tells our own updates apart from external ones (back/
  // forward, "Clear filters" links) without overwriting in-progress typing.
  const [submitted, setSubmitted] = useState(query);
  const [syncedQuery, setSyncedQuery] = useState(query);

  if (query !== syncedQuery) {
    setSyncedQuery(query);
    if (query !== submitted) {
      setValue(query);
      setSubmitted(query);
    }
  }

  const submit = (raw: string) => {
    const next = raw.trim();
    if (isListing && next === query) return;
    setSubmitted(next);
    // A new query always resets pagination; the active category is kept.
    const href = buildCatalogHref({ query: next, category, page: 1 });
    startTransition(() => {
      // `replace` while typing on the listing so history isn't flooded with
      // one entry per keystroke; `push` when coming from another page.
      if (isListing) router.replace(href, { scroll: false });
      else router.push(href);
    });
  };

  const { debounced: debouncedSubmit, cancel } = useDebouncedCallback(submit, SEARCH_DEBOUNCE_MS);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    cancel();
    submit(value);
  };

  const clear = () => {
    cancel();
    setValue("");
    if (isListing) submit("");
  };

  return (
    <form role="search" onSubmit={handleSubmit} className="relative">
      <label htmlFor="product-search" className="sr-only">
        Search products
      </label>
      <SearchIcon className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-slate-500" />
      <input
        id="product-search"
        type="search"
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
          if (isListing) debouncedSubmit(event.target.value);
        }}
        placeholder="Search products..."
        autoComplete="off"
        maxLength={100}
        enterKeyHint="search"
        className={inputClassName}
      />
      <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center">
        {isPending ? (
          <SpinnerIcon className="m-1.5 size-5 animate-spin text-slate-400" aria-label="Searching" />
        ) : (
          value && (
            <button
              type="button"
              onClick={clear}
              className="rounded-full p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
              aria-label="Clear search"
            >
              <XIcon className="size-4" />
            </button>
          )
        )}
      </div>
    </form>
  );
}

/** Static placeholder rendered in the prerendered shell before the URL is known. */
export function SearchBarFallback() {
  return (
    <div className="relative" aria-hidden="true">
      <SearchIcon className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-slate-500" />
      <input disabled tabIndex={-1} placeholder="Search products..." className={inputClassName} />
    </div>
  );
}
