import type { Address } from "@/types";

export const demoAddresses: Address[] = [
  {
    id: "addr-home",
    type: "Home",
    contactName: "Dinesh Kumar",
    mobile: "9876543242",
    house: "3/12, Lake View Apartment",
    street: "Housing Board Road",
    landmark: "Near bus stand",
    city: "Tirupattur",
    state: "Tamil Nadu",
    pincode: "635601",
    isDefault: true,
  },
  {
    id: "addr-office",
    type: "Office",
    contactName: "Dinesh Kumar",
    mobile: "9876543242",
    house: "22B",
    street: "Anna Nagar Main Road",
    landmark: "Opposite metro station",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: "600040",
  },
];
