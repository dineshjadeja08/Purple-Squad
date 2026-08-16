import { mockDelay } from "@/lib/utils";
import type { Address } from "@/types";

export const addressService = {
  async detectCurrentLocation(): Promise<Omit<Address, "id">> {
    await mockDelay(350);
    return {
      type: "Home",
      contactName: "Dinesh Kumar",
      mobile: "9876543242",
      house: "Current location",
      street: "Housing Board Road",
      landmark: "Approximate location",
      city: "Tirupattur",
      state: "Tamil Nadu",
      pincode: "635601",
    };
  },
};
