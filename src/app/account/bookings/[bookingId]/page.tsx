import { BookingDetailClient } from "@/components/account/account-pages";

type BookingParams = { params: Promise<{ bookingId: string }> };

export const metadata = { title: "Booking Details" };

export default async function BookingDetailsPage({ params }: BookingParams) {
  const { bookingId } = await params;
  return <BookingDetailClient bookingId={bookingId} />;
}
