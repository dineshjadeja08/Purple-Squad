import type { TimeSlot } from "@/types";

export const timeSlots: TimeSlot[] = [
  { id: "m-0800", startTime: "08:00 AM", endTime: "09:00 AM", period: "Morning", status: "available" },
  { id: "m-0930", startTime: "09:30 AM", endTime: "10:30 AM", period: "Morning", status: "limited" },
  { id: "m-1100", startTime: "11:00 AM", endTime: "12:00 PM", period: "Morning", status: "available" },
  { id: "a-1300", startTime: "01:00 PM", endTime: "02:00 PM", period: "Afternoon", status: "available" },
  { id: "a-1430", startTime: "02:30 PM", endTime: "03:30 PM", period: "Afternoon", status: "unavailable" },
  { id: "a-1600", startTime: "04:00 PM", endTime: "05:00 PM", period: "Afternoon", status: "available" },
  { id: "e-1800", startTime: "06:00 PM", endTime: "07:00 PM", period: "Evening", status: "limited" },
  { id: "e-1930", startTime: "07:30 PM", endTime: "08:30 PM", period: "Evening", status: "available" },
];

export function nextSevenDays() {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index);
    return date.toISOString();
  });
}
