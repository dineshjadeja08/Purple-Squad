import type { Category } from "@/types";

export const categories: Category[] = [
  { id: "cat-ac", slug: "ac-services", name: "AC Services", description: "Cleaning, repair, gas refill and installation.", icon: "Wind", status: "active" },
  { id: "cat-cleaning", slug: "cleaning", name: "Cleaning", description: "Deep cleaning for homes and kitchens.", icon: "Sparkles", status: "coming-soon" },
  { id: "cat-plumbing", slug: "plumbing", name: "Plumbing", description: "Leaks, fittings and urgent repairs.", icon: "Wrench", status: "coming-soon" },
  { id: "cat-electrical", slug: "electrical", name: "Electrical", description: "Switches, wiring and appliance checks.", icon: "Zap", status: "coming-soon" },
  { id: "cat-appliance", slug: "appliance-repair", name: "Appliance Repair", description: "Fridge, washer and kitchen appliance repair.", icon: "Plug", status: "coming-soon" },
  { id: "cat-painting", slug: "painting", name: "Painting", description: "Interior touch-ups and full room painting.", icon: "Paintbrush", status: "coming-soon" },
];
