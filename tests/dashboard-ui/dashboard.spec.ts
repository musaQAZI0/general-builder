import { expect, test } from "@playwright/test";
import { encode } from "next-auth/jwt";

const statuses = ["Received", "Reviewing", "Estimate Sent", "Approved", "In Progress", "Completed"];
const quotes = statuses.map((status, index) => ({
  _id: `request-${index}`,
  service: `Project ${index + 1}`,
  message: `Building request ${index + 1}`,
  status,
  postcode: "SW11 1AA",
  budget: "GBP 10k-25k",
  timeline: "Within 1-3 months",
  createdAt: "2026-12-01T10:00:00.000Z",
  updatedAt: `2026-12-${String(index + 2).padStart(2, "0")}T10:00:00.000Z`,
  adminNotes: index === 5 ? "Final handover complete." : "",
}));

test.beforeEach(async ({ context, page }) => {
  const token = await encode({ secret: "dashboard-ui-test-only", token: { id: "ui-fixture", email: "alex@example.com" } });
  await context.addCookies([{ name: "next-auth.session-token", value: token, domain: "localhost", path: "/" }]);
  const session = await (await page.request.get("/api/auth/session")).json();
  expect(session.user.email).toBe("alex@example.com");
  await page.route("**/api/quotes", route => route.fulfill({ json: { quotes } }));
});

test("overview shows live counts and recent updates in date order", async ({ page }, testInfo) => {
  await page.goto("/dashboard");
  await expect(page.getByRole("heading", { name: /Good to see you, alex/i })).toBeVisible();
  const summary = page.getByRole("region", { name: "Request summary" });
  await expect(summary.getByRole("article").filter({ hasText: "Total requests" })).toContainText("6");
  await expect(summary.getByRole("article").filter({ hasText: "Active requests" })).toContainText("5");
  await expect(summary.getByRole("article").filter({ hasText: "Completed" })).toContainText("1");
  const recent = page.getByRole("region", { name: "Recent activity" });
  await expect(recent.getByRole("article")).toHaveCount(3);
  await expect(recent.getByRole("article").first()).toContainText("Project 6");
  await expect(recent).toContainText("Final handover complete.");
  await expect(page.getByText("Typical reply", { exact: true })).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: `test-results/refined-overview-${testInfo.project.name}.png`, fullPage: true });
});

test("request filters and expandable details preserve project information", async ({ page }, testInfo) => {
  await page.goto("/dashboard/requests");
  await expect(page.getByRole("article")).toHaveCount(6);
  await page.getByRole("button", { name: "Completed", exact: true }).click();
  await expect(page.getByRole("article")).toHaveCount(1);
  await expect(page.getByRole("article")).toContainText("Project 6");
  await expect(page.getByText("SW11 1AA", { exact: true })).toBeHidden();
  await page.locator("summary").click();
  await expect(page.getByText("SW11 1AA", { exact: true })).toBeVisible();
  await expect(page.getByText("GBP 10k-25k", { exact: true })).toBeVisible();
  await expect(page.getByText("Final handover complete.", { exact: true })).toBeVisible();
  await page.screenshot({ path: `test-results/refined-requests-${testInfo.project.name}.png`, fullPage: true });
  await page.getByRole("button", { name: "Active", exact: true }).click();
  await expect(page.getByRole("article")).toHaveCount(5);
  await page.getByRole("button", { name: "All requests", exact: true }).click();
  await expect(page.getByRole("article")).toHaveCount(6);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("empty state and failure recovery lead to a new request with breadcrumbs", async ({ page }, testInfo) => {
  let failed = true;
  await page.route("**/api/quotes", route => route.fulfill({ status: failed ? 500 : 200, json: failed ? { error: "Unavailable" } : { quotes: [] } }));
  await page.goto("/dashboard/requests");
  await expect(page.getByText("Unable to load your requests.", { exact: true })).toBeVisible();
  failed = false;
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(page.getByRole("heading", { name: "No project requests yet" })).toBeVisible();
  await page.getByRole("link", { name: "Create your first request" }).click();
  await expect(page).toHaveURL(/\/dashboard\/request$/);
  await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Request a Quote", exact: true })).toBeVisible();
  const nav = page.getByRole("navigation", { name: testInfo.project.name === "Mobile" ? "Mobile dashboard navigation" : "Dashboard navigation", exact: true });
  await expect(nav.getByRole("link", { name: "Requests", exact: true })).toHaveAttribute("aria-current", "page");
});
