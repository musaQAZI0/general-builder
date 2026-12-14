import { test, expect } from "@playwright/test";
import { login, logout } from "./helpers/auth";
import { TEST_USER } from "./helpers/constants";

const SERVICES = [
  "Extensions",
  "Refurbishment",
  "Electrical",
  "Plumbing",
  "Painting",
];

test.describe("Dashboard / services", () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  test("all 5 service cards render with correct titles", async ({ page }) => {
    await page.goto("/dashboard/services");
    for (const name of SERVICES) {
      await expect(
        page.getByRole("link", { name: new RegExp(name) })
      ).toBeVisible();
    }
  });

  test("dashboard navigation opens separate routes and survives reload", async ({ page }, testInfo) => {
    const mobile = testInfo.project.name === "Mobile Chrome";
    const navigation = page.getByRole("navigation", { name: mobile ? "Mobile dashboard navigation" : "Dashboard navigation", exact: true });
    for (const [label, route, heading] of [
      ["Requests", "/dashboard/requests", "Project request status"],
      ["Services", "/dashboard/services", "Choose a service"],
      ["Accounts", "/dashboard/accounts", "Accounts"],
      ["Support", "/dashboard/support", "Need help?"],
    ]) {
      await navigation.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${route}$`));
      await expect(navigation.getByRole("link", { name: label, exact: true })).toHaveAttribute("aria-current", "page");
      await expect(page.getByRole("heading", { name: heading, exact: true })).toBeVisible();
      await expect(page.getByRole("heading", { name: /Good to see you/ })).toHaveCount(0);
      await expect(page.locator('main a[href^="#"]')).toHaveCount(0);
    }
    await page.reload();
    await expect(page.getByRole("heading", { name: "Need help?", exact: true })).toBeVisible();
    await page.goBack();
    await expect(page).toHaveURL(/\/dashboard\/accounts$/);
    await expect(page.getByRole("heading", { name: "Accounts", exact: true })).toBeVisible();
  });

  test("request loading failures can be retried", async ({ page }) => {
    await page.route("**/api/quotes", route => route.fulfill({ status: 500, json: { error: "Unavailable" } }));
    await page.goto("/dashboard/requests");
    await expect(page.getByRole("alert").filter({ hasText: "Unable to load your requests" })).toBeVisible();
    await page.route("**/api/quotes", route => route.fulfill({ json: { quotes: [] } }));
    await page.getByRole("button", { name: "Try again" }).click();
    await expect(page.getByRole("heading", { name: "No project requests yet" })).toBeVisible();
  });

  test("new request opens the quote form", async ({ page }) => {
    await page.getByRole("link", { name: "New request" }).click();
    await expect(page).toHaveURL(/\/dashboard\/request/);
    await expect(page.getByRole("navigation", { name: "Dashboard navigation", exact: true }).getByRole("link", { name: "Requests", exact: true })).toHaveAttribute("aria-current", "page");

    await expect(
      page.getByRole("heading", { name: "Request a Quote" })
    ).toBeVisible();

    await expect(page.locator('input[name="name"]')).toBeVisible();
    await expect(page.locator('textarea[name="message"]')).toBeVisible();
    await expect(page.locator('input[name="email"]')).toHaveValue(TEST_USER.email);
  });

  test("logout clears the session", async ({ page }) => {
    await logout(page);
    await expect(page).toHaveURL(/\/$/);

    // Session is gone: dashboard now redirects to login.
    await page.goto("/dashboard");
    await expect(page).toHaveURL(/\/login/);
  });
});
