import { StarIcon } from "./icons";

interface RatingProps {
  value?: number;
  /** Number of reviews, shown as "(3)" or "(3 reviews)". */
  count?: number;
  /** "compact" = single star (cards, summary); "stars" = five stars (reviews). */
  variant?: "compact" | "stars";
  /** Show "(3 reviews)" instead of "(3)". */
  longCount?: boolean;
  className?: string;
}

export function Rating({ value, count, variant = "compact", longCount = false, className = "" }: RatingProps) {
  if (value === undefined || value === null) return null;
  const rounded = (Math.round(value * 10) / 10).toFixed(1);
  const label = `Rated ${rounded} out of 5${count !== undefined ? `, ${count} review${count === 1 ? "" : "s"}` : ""}`;
  const countText =
    count === undefined ? null : longCount ? `(${count} review${count === 1 ? "" : "s"})` : `(${count})`;

  return (
    <span className={`inline-flex items-center gap-1.5 text-sm text-slate-700 ${className}`} role="img" aria-label={label}>
      {variant === "compact" ? (
        <StarIcon className="size-4 text-amber-400" />
      ) : (
        <span className="flex" aria-hidden="true">
          {Array.from({ length: 5 }, (_, i) => {
            const fill = Math.min(1, Math.max(0, value - i));
            return (
              <span key={i} className="relative size-4">
                <StarIcon className="absolute inset-0 size-4 text-slate-200" />
                <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                  <StarIcon className="size-4 text-amber-400" />
                </span>
              </span>
            );
          })}
        </span>
      )}
      <span aria-hidden="true">
        <span className="font-medium text-slate-900">{rounded}</span>
        {countText && <span className="text-slate-600"> {countText}</span>}
      </span>
    </span>
  );
}
