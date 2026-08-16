import { describe, expect, it, vi } from "vitest";
import { checkInMemoryRateLimit } from "@/lib/server/rate-limit";

describe("in-memory rate limit", () => {
  it("blocks requests after the configured limit until the window resets", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-08-16T00:00:00.000Z"));

    expect(checkInMemoryRateLimit("support:test", 2, 1_000)).toEqual({ allowed: true });
    expect(checkInMemoryRateLimit("support:test", 2, 1_000)).toEqual({ allowed: true });
    expect(checkInMemoryRateLimit("support:test", 2, 1_000)).toEqual({ allowed: false, retryAfterSeconds: 1 });

    vi.setSystemTime(new Date("2026-08-16T00:00:01.001Z"));
    expect(checkInMemoryRateLimit("support:test", 2, 1_000)).toEqual({ allowed: true });

    vi.useRealTimers();
  });
});
