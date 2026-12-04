import { test, expect } from "@playwright/test";

for (const width of [1440, 390]) {
  test(`bubble descent ${width}px: clear first screen and scattered bubbles after scrolling`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const field = page.locator(".bubble-field");
    await expect(field).toHaveAttribute("aria-hidden", "true");
    await expect(field.locator(".ocean-bubble")).toHaveCount(58);
    expect(
      await field.evaluate((el) => getComputedStyle(el).pointerEvents),
    ).toBe("none");
    expect((await field.boundingBox()).y).toBeGreaterThan(900);
    await page.evaluate(() =>
      window.scrollTo({
        top: document.querySelector(".home-story").offsetTop,
        behavior: "instant",
      }),
    );
    await expect
      .poll(() =>
        page.locator(".ocean-bubble").evaluateAll(
          (bubbles) =>
            bubbles.filter((el) => {
              const box = el.getBoundingClientRect();
              return box.top < innerHeight && box.bottom > 0;
            }).length,
        ),
      )
      .toBeGreaterThan(3);
    expect(
      await page
        .locator(".ocean-bubble")
        .first()
        .evaluate((el) => getComputedStyle(el).backgroundImage),
    ).toContain("air-bubble-v1.png");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
  });
}
