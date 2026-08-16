import { describe, expect, it } from "vitest";
import { getProductionReadinessIssues, type RuntimeEnvironment } from "@/lib/env";

const baseEnv: RuntimeEnvironment = {
  NODE_ENV: "production",
  APP_ENV: "production",
  NEXT_PUBLIC_APP_ENV: "production",
  NEXT_PUBLIC_APP_URL: "https://staging.purplesquad.example",
  NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
  NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon",
  SUPABASE_SERVICE_ROLE_KEY: "service",
  NEXT_PUBLIC_RAZORPAY_KEY_ID: "rzp_test_123",
  RAZORPAY_KEY_SECRET: "secret",
  RAZORPAY_WEBHOOK_SECRET: "webhook",
  ENABLE_MOCK_PAYMENTS: "false",
  ENABLE_DEV_MOCK_AUTH: "false",
  NEXT_PUBLIC_ENABLE_DEV_MOCK_AUTH: "false",
  ENABLE_DEV_MOCK_PAYMENT: "false",
  NEXT_PUBLIC_ENABLE_DEV_MOCK_PAYMENT: "false",
  EMAIL_PROVIDER: "development",
  EMAIL_FROM: "",
  RESEND_API_KEY: "",
  WHATSAPP_PROVIDER: "development",
  WHATSAPP_ACCESS_TOKEN: "",
  NEXT_PUBLIC_GA_MEASUREMENT_ID: "",
  SENTRY_DSN: "",
  SENTRY_AUTH_TOKEN: "",
};

describe("runtime environment readiness", () => {
  it("blocks mock payments in production", () => {
    const issues = getProductionReadinessIssues({ ...baseEnv, ENABLE_MOCK_PAYMENTS: "true" });
    expect(issues).toContain("Development mock payment must not be enabled in staging or production.");
  });

  it("blocks development auth and payment mocks in staging", () => {
    const issues = getProductionReadinessIssues({
      ...baseEnv,
      APP_ENV: "staging",
      NEXT_PUBLIC_APP_ENV: "staging",
      EMAIL_PROVIDER: "development",
      ENABLE_DEV_MOCK_AUTH: "true",
      NEXT_PUBLIC_ENABLE_DEV_MOCK_PAYMENT: "true",
    });
    expect(issues).toContain("Development mock auth must not be enabled in staging or production.");
    expect(issues).toContain("Development mock payment must not be enabled in staging or production.");
  });

  it("requires public and server environment identity to match", () => {
    const issues = getProductionReadinessIssues({ ...baseEnv, APP_ENV: "staging", NEXT_PUBLIC_APP_ENV: "production" });
    expect(issues).toContain("APP_ENV and NEXT_PUBLIC_APP_ENV must match.");
  });

  it("requires payment and Supabase credentials for readiness", () => {
    const issues = getProductionReadinessIssues({ ...baseEnv, RAZORPAY_KEY_SECRET: "", SUPABASE_SERVICE_ROLE_KEY: "" });
    expect(issues).toContain("RAZORPAY_KEY_SECRET is missing.");
    expect(issues).toContain("SUPABASE_SERVICE_ROLE_KEY is missing for privileged operational tasks.");
  });
});
