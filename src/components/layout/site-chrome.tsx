import Link from "next/link";
import { Suspense } from "react";
import { SearchBar, SearchBarFallback } from "@/components/catalog/search-bar";
import { LogoIcon } from "@/components/ui/icons";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 px-4 py-3 sm:px-6 md:h-18 md:flex-nowrap md:py-0 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-slate-900">
          <LogoIcon className="size-7 text-slate-900" />
          ShopDemo
        </Link>

        <nav aria-label="Main" className="ml-auto self-stretch md:ml-0">
          <Link
            href="/"
            className="relative flex h-full items-center px-2 text-sm font-semibold text-blue-700 after:absolute after:inset-x-0 after:-bottom-3 after:h-0.5 after:rounded-full after:bg-blue-700 md:after:bottom-0"
          >
            Products
          </Link>
        </nav>

        {/* Reads the URL, so it streams in behind a fallback that looks identical. */}
        <div className="w-full md:ml-auto md:w-80 lg:w-96">
          <Suspense fallback={<SearchBarFallback />}>
            <SearchBar />
          </Suspense>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-6 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
        Data provided by{" "}
        <a
          href="https://dummyjson.com/docs/products"
          className="underline underline-offset-2 hover:text-slate-900"
          target="_blank"
          rel="noreferrer"
        >
          DummyJSON
        </a>
        .
      </div>
    </footer>
  );
}
