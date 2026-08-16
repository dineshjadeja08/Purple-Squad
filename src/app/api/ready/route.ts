import { NextResponse } from "next/server";
import { getProductionReadinessIssues } from "@/lib/env";

export function GET() {
  const issues = getProductionReadinessIssues();
  return NextResponse.json({
    status: issues.length ? "degraded" : "ready",
    checks: {
      configuration: issues.length ? "incomplete" : "ok",
    },
  }, { status: issues.length ? 503 : 200 });
}
