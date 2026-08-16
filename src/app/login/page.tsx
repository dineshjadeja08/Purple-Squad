import { Suspense } from "react";
import { LoginClient } from "@/components/auth/login-client";

export const metadata = { title: "Login" };

export default function LoginPage() {
  return <Suspense><LoginClient /></Suspense>;
}
