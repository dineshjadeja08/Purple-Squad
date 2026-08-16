import { Star } from "lucide-react";

export function RatingDisplay({ rating, count }: { rating: number; count: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm text-neutral-600">
      <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden />
      <span className="font-semibold text-neutral-900">{rating}</span>
      <span>({count.toLocaleString("en-IN")})</span>
    </span>
  );
}
