export function hasSupabaseBrowserEnv() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

export function getPublicAppEnvironment() {
  return process.env.NEXT_PUBLIC_APP_ENV ?? "development";
}

export function isPublicExternalEnvironment() {
  const env = getPublicAppEnvironment();
  return env === "staging" || env === "production";
}

export function allowDevMockAuth() {
  return !isPublicExternalEnvironment() && process.env.NEXT_PUBLIC_ENABLE_DEV_MOCK_AUTH === "true";
}

export function allowDevMockPayment() {
  return !isPublicExternalEnvironment() && process.env.NEXT_PUBLIC_ENABLE_DEV_MOCK_PAYMENT === "true";
}

export function getSupabaseBrowserEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    throw new Error("Supabase browser environment variables are not configured.");
  }
  return { url, anonKey };
}

export function getSupabaseServiceRoleKey() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("SUPABASE_SERVICE_ROLE_KEY is not configured.");
  return key;
}
