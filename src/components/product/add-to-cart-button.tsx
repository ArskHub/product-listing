"use client";

import { useEffect, useState } from "react";
import { CartIcon, CheckIcon } from "@/components/ui/icons";

/**
 * "Add to Cart" call to action from the design. A cart is outside this
 * assignment's scope, so the button only confirms the action visually.
 */
export function AddToCartButton({ disabled }: { disabled?: boolean }) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timeout = setTimeout(() => setAdded(false), 2000);
    return () => clearTimeout(timeout);
  }, [added]);

  return (
    <div>
      <button
        type="button"
        disabled={disabled}
        onClick={() => setAdded(true)}
        className="inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-lg bg-blue-700 px-6 text-base font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        {added ? <CheckIcon className="size-5" /> : <CartIcon className="size-5" />}
        {disabled ? "Out of Stock" : added ? "Added to Cart" : "Add to Cart"}
      </button>
      <p role="status" className="sr-only">
        {added ? "Added to cart" : ""}
      </p>
    </div>
  );
}
