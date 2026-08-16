import { type NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { hasSupabaseBrowserEnv, getSupabaseBrowserEnv } from "@/lib/supabase/env";
import type { Database } from "@/lib/supabase/database.types";

const protectedPrefixes = ["/account", "/checkout/address", "/checkout/schedule", "/checkout/details", "/checkout/review", "/checkout/payment"];
const adminPrefixes = ["/admin"];
const technicianPrefixes = ["/partner/dashboard", "/partner/jobs", "/partner/earnings", "/partner/profile"];

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });
  if (!hasSupabaseBrowserEnv()) return response;

  const { url, anonKey } = getSupabaseBrowserEnv();
  const supabase = createServerClient<Database>(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const { data } = await supabase.auth.getUser();
  const pathname = request.nextUrl.pathname;
  if (!data.user && protectedPrefixes.some((prefix) => pathname.startsWith(prefix))) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/login";
    redirectUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(redirectUrl);
  }
  if (data.user && adminPrefixes.some((prefix) => pathname.startsWith(prefix))) {
    const { data: role } = await supabase.from("user_roles").select("role").eq("user_id", data.user.id).eq("role", "admin").maybeSingle();
    if (!role) return NextResponse.redirect(new URL("/", request.url));
  }
  if (data.user && technicianPrefixes.some((prefix) => pathname.startsWith(prefix))) {
    const { data: role } = await supabase.from("user_roles").select("role").eq("user_id", data.user.id).eq("role", "technician").maybeSingle();
    if (!role) return NextResponse.redirect(new URL("/", request.url));
  }
  return response;
}
