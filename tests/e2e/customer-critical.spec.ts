import { expect, test } from "@playwright/test";

test.describe("customer critical journey", () => {
  test("can browse services and reach the checkout payment boundary", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: /services/i }).first()).toBeVisible();

    await page.goto("/services/ac-services");
    await expect(page.getByRole("heading", { name: /ac/i }).first()).toBeVisible();
    await expect(page.getByText(/add/i).first()).toBeVisible();

    await page.goto("/cart");
    await expect(page.getByRole("heading", { name: /review your selected services/i })).toBeVisible();

    await page.goto("/checkout/payment");
    await expect(page.getByRole("heading", { name: /payment/i })).toBeVisible();
    await expect(page.getByText(/razorpay/i).first()).toBeVisible();
  });

  test("redirects unauthenticated account access toward login or renders guarded account shell", async ({ page }) => {
    await page.goto("/account");
    await expect(page).toHaveURL(/\/account|\/login/);
    await expect(page.getByRole("heading").first()).toBeVisible();
  });
});
