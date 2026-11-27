export type PageItem = number | "ellipsis-start" | "ellipsis-end";

/**
 * Returns the page numbers to render, collapsing long ranges with ellipses,
 * e.g. [1, "ellipsis-start", 7, 8, 9, "ellipsis-end", 17].
 */
export function getPageItems(current: number, total: number, siblings = 1): PageItem[] {
  // first + last + current + siblings on both sides + two ellipses
  const maxVisible = siblings * 2 + 5;
  if (total <= maxVisible) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const start = Math.max(2, current - siblings);
  const end = Math.min(total - 1, current + siblings);
  const showStartEllipsis = start > 3;
  const showEndEllipsis = end < total - 2;

  const items: PageItem[] = [1];

  if (showStartEllipsis) {
    items.push("ellipsis-start");
  } else {
    for (let page = 2; page < start; page++) items.push(page);
  }

  for (let page = start; page <= end; page++) items.push(page);

  if (showEndEllipsis) {
    items.push("ellipsis-end");
  } else {
    for (let page = end + 1; page < total; page++) items.push(page);
  }

  items.push(total);
  return items;
}
