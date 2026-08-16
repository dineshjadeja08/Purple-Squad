import { CheckCircle2 } from "lucide-react";
import { bookingStatusConfig, timelineSteps } from "@/constants/booking-status";
import type { BookingStatus } from "@/types";

export function BookingTimeline({ status }: { status: BookingStatus }) {
  const current = bookingStatusConfig[status].timelineStep;
  return (
    <ol className="space-y-4">
      {timelineSteps.map((step, index) => (
        <li key={step} className="flex gap-3">
          <span className={`mt-0.5 grid h-7 w-7 place-items-center rounded-full ${index < current ? "bg-green-600 text-white" : index === current ? "bg-violet-700 text-white" : "bg-neutral-100 text-neutral-400"}`}>
            <CheckCircle2 className="h-4 w-4" />
          </span>
          <span>
            <span className={`block font-semibold ${index <= current ? "text-neutral-950" : "text-neutral-400"}`}>{step}</span>
            {index === current ? <span className="mt-1 block text-sm text-neutral-500">{bookingStatusConfig[status].description}</span> : null}
          </span>
        </li>
      ))}
    </ol>
  );
}
