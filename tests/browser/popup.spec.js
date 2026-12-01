import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const version of ["a", "b"]) {
  for (const width of [1440, 390]) {
    test(`${version.toUpperCase()} ${width}px: bag/review opens a modal without moving the page and restores focus`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/?version=${version}&storage=browser`);
      await page.getByRole("radio", { name: "M", exact: true }).check();
      const action = page.locator('#product-form button[type="submit"]');
      await action.scrollIntoViewIfNeeded();
      const position = await page.evaluate(() => window.scrollY);
      await action.click();
      const dialog = page.getByRole("dialog", {
        name: "Demo bag and simulated checkout",
      });
      await expect(dialog).toBeVisible();
      await expect(page.locator("#bag-count")).toHaveText("1");
      expect(await page.evaluate(() => window.scrollY)).toBe(position);
      expect(
        await dialog.evaluate((element) => element.matches(":modal")),
      ).toBeTruthy();
      if (version === "b")
        await expect(page.locator("#checkout")).toBeVisible();
      await page.locator("#close-shop").focus();
      await page.keyboard.press("Shift+Tab");
      expect(
        await dialog.evaluate((element) =>
          element.contains(document.activeElement),
        ),
      ).toBeTruthy();
      await page.keyboard.press("Tab");
      await expect(page.locator("#close-shop")).toBeFocused();
      expect(
        (
          await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
            .analyze()
        ).violations,
      ).toEqual([]);
      await page.screenshot({ path: `.preview/popup-${version}-${width}.png` });
      await page.keyboard.press("Escape");
      await expect(dialog).not.toBeVisible();
      await expect(action).toBeFocused();
      expect(await page.evaluate(() => window.scrollY)).toBe(position);
      const bagLink = page.getByRole("link", {
        name: "View demo bag",
        exact: true,
      });
      await bagLink.click();
      await expect(dialog).toBeVisible();
      await page
        .getByRole("button", { name: "Close popup", exact: true })
        .click();
      await expect(dialog).not.toBeVisible();
      await expect(bagLink).toBeFocused();
    });
  }
}
