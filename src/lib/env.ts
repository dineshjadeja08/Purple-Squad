import { z } from "zod";

const serverEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  APP_ENV: z.enum(["local", "development", "staging", "production"]).default("development"),
  NEXT_PUBLIC_APP_ENV: z.enum(["local", "development", "staging", "production"]).optional(),
  NEXT_PUBLIC_APP_URL: z.string().url().optional().or(z.literal("")),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional().or(z.literal("")),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().optional().or(z.literal("")),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional().or(z.literal("")),
  NEXT_PUBLIC_RAZORPAY_KEY_ID: z.string().optional().or(z.literal("")),
  RAZORPAY_KEY_SECRET: z.string().optional().or(z.literal("")),
  RAZORPAY_WEBHOOK_SECRET: z.string().optional().or(z.literal("")),
  ENABLE_MOCK_PAYMENTS: z.string().optional(),
  ENABLE_DEV_MOCK_AUTH: z.string().optional(),
  NEXT_PUBLIC_ENABLE_DEV_MOCK_AUTH: z.string().optional(),
  ENABLE_DEV_MOCK_PAYMENT: z.string().optional(),
  NEXT_PUBLIC_ENABLE_DEV_MOCK_PAYMENT: z.string().optional(),
  EMAIL_PROVIDER: z.string().optional(),
  EMAIL_FROM: z.string().optional().or(z.literal("")),
  RESEND_API_KEY: z.string().optional().or(z.literal("")),
  WHATSAPP_PROVIDER: z.string().optional(),
  WHATSAPP_ACCESS_TOKEN: z.string().optional().or(z.literal("")),
  NEXT_PUBLIC_GA_MEASUREMENT_ID: z.string().optional().or(z.literal("")),
  SENTRY_DSN: z.string().optional().or(z.literal("")),
  SENTRY_AUTH_TOKEN: z.string().optional().or(z.literal("")),
});

export type RuntimeEnvironment = z.infer<typeof serverEnvSchema>;

export function getRuntimeEnvironment(): RuntimeEnvironment {
  return serverEnvSchema.parse(process.env);
}

export function getEffectiveAppEnvironment(env = getRuntimeEnvironment()) {
  return env.NEXT_PUBLIC_APP_ENV ?? env.APP_ENV;
}

export function isExternallyHostedEnvironment(env = getRuntimeEnvironment()) {
  const appEnv = getEffectiveAppEnvironment(env);
  return appEnv === "staging" || appEnv === "production" || env.APP_ENV === "staging" || env.APP_ENV === "production";
}

export function isDevMockAuthEnabled(env = getRuntimeEnvironment()) {
  return env.ENABLE_DEV_MOCK_AUTH === "true" || env.NEXT_PUBLIC_ENABLE_DEV_MOCK_AUTH === "true";
}

export function isDevMockPaymentEnabled(env = getRuntimeEnvironment()) {
  return env.ENABLE_DEV_MOCK_PAYMENT === "true" || env.NEXT_PUBLIC_ENABLE_DEV_MOCK_PAYMENT === "true" || env.ENABLE_MOCK_PAYMENTS === "true";
}

export function getProductionReadinessIssues(env = getRuntimeEnvironment()) {
  const issues: string[] = [];
  const externallyHosted = isExternallyHostedEnvironment(env);
  const appEnv = getEffectiveAppEnvironment(env);
  if (env.NEXT_PUBLIC_APP_ENV && env.NEXT_PUBLIC_APP_ENV !== env.APP_ENV) issues.push("APP_ENV and NEXT_PUBLIC_APP_ENV must match.");
  if (externallyHosted && !env.NEXT_PUBLIC_APP_URL) issues.push("NEXT_PUBLIC_APP_URL is missing.");
  if (!env.NEXT_PUBLIC_SUPABASE_URL) issues.push("NEXT_PUBLIC_SUPABASE_URL is missing.");
  if (!env.NEXT_PUBLIC_SUPABASE_ANON_KEY) issues.push("NEXT_PUBLIC_SUPABASE_ANON_KEY is missing.");
  if (!env.SUPABASE_SERVICE_ROLE_KEY) issues.push("SUPABASE_SERVICE_ROLE_KEY is missing for privileged operational tasks.");
  if (!env.NEXT_PUBLIC_RAZORPAY_KEY_ID) issues.push("NEXT_PUBLIC_RAZORPAY_KEY_ID is missing.");
  if (!env.RAZORPAY_KEY_SECRET) issues.push("RAZORPAY_KEY_SECRET is missing.");
  if (!env.RAZORPAY_WEBHOOK_SECRET) issues.push("RAZORPAY_WEBHOOK_SECRET is missing.");
  if (externallyHosted && isDevMockAuthEnabled(env)) issues.push("Development mock auth must not be enabled in staging or production.");
  if (externallyHosted && isDevMockPaymentEnabled(env)) issues.push("Development mock payment must not be enabled in staging or production.");
  if (appEnv === "production" && env.EMAIL_PROVIDER === "development") issues.push("EMAIL_PROVIDER must not be development in production.");
  return issues;
}

export function assertProductionSafeEnvironment() {
  const issues = getProductionReadinessIssues();
  const env = getRuntimeEnvironment();
  if (isExternallyHostedEnvironment(env) && issues.length) {
    throw new Error(`External environment is not ready: ${issues.join(" ")}`);
  }
}
