import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("saved bag, quantity editing, review and durable simulated confirmation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/shop.html");
  await page.getByRole("radio", { name: "M", exact: true }).check();
  await page
    .getByRole("button", { name: "Add to demo bag", exact: true })
    .click();
  await expect(page.locator("#bag-count")).toHaveText("1");
  await page.reload();
  await expect(page.locator("#bag-count")).toHaveText("1");
  await page.getByRole("link", { name: "View demo bag", exact: true }).click();
  await page.getByLabel("Quantity for size M").selectOption("2");
  await page
    .getByRole("button", { name: "Update size M", exact: true })
    .click();
  await expect(page.locator("#bag-count")).toHaveText("2");
  await page.getByRole("button", { name: "Review simulated checkout" }).click();
  await expect(page.locator("#checkout-total")).toHaveText(
    "Sample total: $56.00 USD",
  );
  await expect(page.locator("#checkout-title")).toBeFocused();
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.getByRole("button", { name: "Place simulated order" }).click();
  await expect(page.locator("#confirmation")).toBeVisible();
  await expect(page.locator("#bag-count")).toHaveText("0");
  await expect(page.locator("#order-total")).toHaveText(
    "Sample total: $56.00 USD",
  );
  await expect(page.locator("#confirmation")).toContainText(
    "No money was charged",
  );
  const reference = await page.locator("#order-reference").textContent();
  await page.reload();
  await expect(page.locator("#order-reference")).toHaveText(reference);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
});

test("failed checkout keeps the bag and allows a safe retry", async ({
  page,
}) => {
  await page.goto("/shop.html");
  await page.getByRole("radio", { name: "S", exact: true }).check();
  await page
    .getByRole("button", { name: "Add to demo bag", exact: true })
    .click();
  await expect(page.locator("#bag-count")).toHaveText("1");
  await page.getByRole("button", { name: "Review simulated checkout" }).click();
  await page.route("**/api/checkout", (route) =>
    route.fulfill({
      status: 500,
      contentType: "application/json",
      body: JSON.stringify({ error: "Could not save your changes." }),
    }),
  );
  await page.getByRole("button", { name: "Place simulated order" }).click();
  await expect(page.locator("#checkout-status")).toContainText("retry safely");
  await expect(page.locator("#bag-count")).toHaveText("1");
  await expect(page.locator("#confirmation")).toBeHidden();
  await page.unroute("**/api/checkout");
  await page.getByRole("button", { name: "Place simulated order" }).click();
  await expect(page.locator("#confirmation")).toBeVisible();
});

test("a lost successful response can be retried after reload without duplicating the order", async ({
  page,
}) => {
  await page.goto("/shop.html");
  await page.getByRole("radio", { name: "L", exact: true }).check();
  await page
    .getByRole("button", { name: "Add to demo bag", exact: true })
    .click();
  await expect(page.locator("#bag-count")).toHaveText("1");
  await page.getByRole("button", { name: "Review simulated checkout" }).click();
  let saved;
  await page.route("**/api/checkout", async (route) => {
    const response = await route.fetch();
    saved = await response.json();
    await route.abort("failed");
  });
  await page.getByRole("button", { name: "Place simulated order" }).click();
  await expect(page.locator("#checkout-status")).toContainText("retry safely");
  await page.unroute("**/api/checkout");
  await page.reload();
  await expect(page.locator("#checkout-status")).toContainText(
    "earlier submission",
  );
  await page.getByRole("button", { name: "Place simulated order" }).click();
  await expect(page.locator("#order-reference")).toContainText(saved.id);
  await expect(page.locator("#order-total")).toHaveText(
    "Sample total: $28.00 USD",
  );
});
