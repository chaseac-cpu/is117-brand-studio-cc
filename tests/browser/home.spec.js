import { test, expect } from "@playwright/test";

test("homepage introduces the brand and leads to a persistent demo shop", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Understated style",
  );
  await expect(page.locator("#styling article")).toHaveCount(3);
  await expect(page.locator("#product-form")).toHaveCount(0);
  await page.getByRole("link", { name: "Shop the tee", exact: true }).click();
  await expect(page).toHaveURL(/\/shop.html$/);
  await page.getByRole("radio", { name: "M", exact: true }).check();
  await page
    .getByRole("button", { name: "Add to demo bag", exact: true })
    .click();
  await page.getByRole("button", { name: "Close popup" }).click();
  await page.getByRole("link", { name: "Home", exact: true }).click();
  await page.getByRole("link", { name: "Shop the tee", exact: true }).click();
  await expect(page.locator("#bag-count")).toHaveText("1");
});

test("previously shared links retain their version and storage mode", async ({
  page,
}) => {
  await page.goto("/index.html?version=b&storage=browser#order-history");
  await expect(page).toHaveURL(
    /\/shop.html\?version=b&storage=browser#order-history$/,
  );
  await expect(page.locator("html")).toHaveAttribute("data-version", "B");
  await expect(page.locator("#storage-mode")).toContainText("Pages demo");
});
