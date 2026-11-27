"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Horizontal scroller that keeps the active item (`aria-current="page"`)
 * visible, e.g. when a deep-linked category is far to the right on mobile.
 */
export function ScrollActiveIntoView({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    const active = container?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!container || !active) return;
    const offset = active.offsetLeft - container.offsetLeft;
    if (offset < container.scrollLeft || offset + active.offsetWidth > container.scrollLeft + container.clientWidth) {
      container.scrollTo({ left: offset - 16 });
    }
  });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
