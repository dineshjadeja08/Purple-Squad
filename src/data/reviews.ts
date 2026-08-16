import type { Review } from "@/types";

export const reviews: Review[] = [
  { id: "rev-1", customer: "Dinesh K.", rating: 5, service: "AC Foam Jet Service", review: "The technician explained the work clearly and the AC feels noticeably cleaner.", date: "12 Aug 2026", verified: true },
  { id: "rev-2", customer: "Meera S.", rating: 5, service: "AC Check-up", review: "Quick diagnosis, transparent quote, and no pressure to approve extra work.", date: "9 Aug 2026", verified: true },
  { id: "rev-3", customer: "Arun P.", rating: 4, service: "AC Repair", review: "Professional visit and clean finishing. Slot tracking could be more detailed.", date: "3 Aug 2026", verified: false },
];
