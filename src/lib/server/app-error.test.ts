import { describe, expect, it } from "vitest";
import { mapDatabaseError } from "@/lib/server/app-error";

describe("mapDatabaseError", () => {
  it("maps slot capacity errors to customer-safe copy", () => {
    const error = mapDatabaseError({ message: "slot_capacity_exceeded" });
    expect(error.code).toBe("SLOT_UNAVAILABLE");
  });

  it("maps invalid coupon failures", () => {
    const error = mapDatabaseError({ message: "invalid_coupon" });
    expect(error.code).toBe("INVALID_COUPON");
  });
});
