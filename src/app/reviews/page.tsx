import { reviews } from "@/data/reviews";
import { Badge } from "@/components/ui/badge";
import { SimplePage } from "@/components/common/simple-page";

export const metadata = { title: "Reviews" };

export default function ReviewsPage() {
  return (
    <SimplePage title="Reviews" description="Verified customer feedback prepared for service and location filters.">
      <div className="grid gap-4 md:grid-cols-3">
        {reviews.map((review) => (
          <article key={review.id} className="rounded-2xl border border-neutral-200 bg-white p-5">
            <p className="font-semibold text-neutral-950">{review.customer}</p>
            <p className="mt-2 text-sm leading-6 text-neutral-600">{review.review}</p>
            <div className="mt-4 flex items-center justify-between text-sm text-neutral-500"><span>{review.service}</span>{review.verified ? <Badge>Verified</Badge> : null}</div>
          </article>
        ))}
      </div>
    </SimplePage>
  );
}
