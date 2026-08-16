"use client";

import { nextSevenDays, timeSlots } from "@/data/time-slots";
import { formatCompactDate } from "@/lib/utils";
import { useCheckoutStore } from "@/stores/checkout.store";
import type { TimeSlot } from "@/types";

export function DateSelector() {
  const selectedDate = useCheckoutStore((state) => state.selectedDate);
  const selectedSlot = useCheckoutStore((state) => state.selectedSlot);
  const setSchedule = useCheckoutStore((state) => state.setSchedule);
  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {nextSevenDays().map((date, index) => {
        const active = selectedDate?.slice(0, 10) === date.slice(0, 10);
        return (
          <button key={date} type="button" onClick={() => setSchedule(date, selectedSlot ?? timeSlots[0])} className={`min-w-24 rounded-lg border p-3 text-left ${active ? "border-violet-700 bg-violet-50" : "border-neutral-200 bg-white"}`}>
            <span className="block text-sm font-semibold text-neutral-950">{index === 0 ? "Today" : index === 1 ? "Tomorrow" : new Intl.DateTimeFormat("en-IN", { weekday: "short" }).format(new Date(date))}</span>
            <span className="mt-1 block text-sm text-neutral-500">{formatCompactDate(date)}</span>
          </button>
        );
      })}
    </div>
  );
}

export function TimeSlotSelector() {
  const selectedDate = useCheckoutStore((state) => state.selectedDate) ?? nextSevenDays()[0];
  const selectedSlot = useCheckoutStore((state) => state.selectedSlot);
  const setSchedule = useCheckoutStore((state) => state.setSchedule);
  const periods = ["Morning", "Afternoon", "Evening"] as const;
  return (
    <div className="space-y-5">
      {periods.map((period) => (
        <section key={period}>
          <h3 className="font-semibold text-neutral-950">{period}</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {timeSlots.filter((slot) => slot.period === period).map((slot) => <SlotButton key={slot.id} slot={slot} selected={selectedSlot?.id === slot.id} onSelect={() => setSchedule(selectedDate, slot)} />)}
          </div>
        </section>
      ))}
    </div>
  );
}

function SlotButton({ slot, selected, onSelect }: { slot: TimeSlot; selected: boolean; onSelect: () => void }) {
  const unavailable = slot.status === "unavailable";
  return (
    <button type="button" disabled={unavailable} onClick={onSelect} className={`rounded-lg border p-3 text-left transition disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-400 ${selected ? "border-violet-700 bg-violet-50" : "border-neutral-200 bg-white hover:border-violet-200"}`}>
      <span className="block font-semibold">{slot.startTime}</span>
      <span className="mt-1 block text-xs text-neutral-500">{slot.status === "limited" ? "Only 1 slot left" : slot.status}</span>
    </button>
  );
}
