import { expect, test } from "@playwright/test";

test.describe("role guardrails", () => {
  test("admin route does not expose mutation controls to an anonymous session", async ({ page }) => {
    await page.goto("/admin");
    await expect(page.getByRole("heading").first()).toBeVisible();
    await expect(page.getByRole("button", { name: /assign|refund|delete|deactivate/i })).toHaveCount(0);
  });

  test("technician route renders a bounded operations surface", async ({ page }) => {
    await page.goto("/partner/jobs");
    await expect(page.getByRole("heading").first()).toBeVisible();
    await expect(page.getByText(/job|technician|partner/i).first()).toBeVisible();
  });
});
