import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, writeFile } from "node:fs/promises";

for (const storage of ["sqlite", "browser"]) {
  for (const version of ["a", "b"]) {
    test(`${storage} ${version.toUpperCase()}: same purchase, invalid input, edit and history after reload`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      if (storage === "browser")
        await page.route("**/api/**", (route) => route.abort());
      await page.goto(
        `/?version=${version}${storage === "browser" ? "&storage=browser" : ""}`,
      );
      await expect(page.locator("#version-description")).toContainText(
        `Version ${version.toUpperCase()}`,
      );
      expect(
        await page.evaluate(() => {
          const sections = [...document.querySelectorAll("main > section")];
          return sections[0].id === "styling";
        }),
      ).toBe(false);
      await page
        .getByRole("button", {
          name: version === "b" ? "Review demo order" : "Add to demo bag",
          exact: true,
        })
        .click();
      await expect(page.locator("#size-error")).toBeVisible();
      await expect(page.locator("#bag-count")).toHaveText("0");
      await page.getByRole("radio", { name: "M", exact: true }).check();
      for (const quantity of ["0", "1.5", "11"]) {
        await page.locator("#product-quantity").fill(quantity);
        await page
          .getByRole("button", {
            name: version === "b" ? "Review demo order" : "Add to demo bag",
            exact: true,
          })
          .click();
        await expect(page.locator("#quantity-error")).toBeVisible();
        await expect(page.locator("#bag-count")).toHaveText("0");
      }
      await page.locator("#product-quantity").fill("2");
      await page
        .getByRole("button", {
          name: version === "b" ? "Review demo order" : "Add to demo bag",
          exact: true,
        })
        .click();
      await expect(page.locator("#bag-count")).toHaveText("2");
      await expect(page.locator("#bag-total")).toHaveText(
        "Sample total: $56.00 USD",
      );
      if (version === "b")
        await page
          .getByRole("button", { name: "Back to bag", exact: true })
          .click();
      await page.getByLabel("Quantity for size M").selectOption("3");
      await page
        .getByRole("button", { name: "Update size M", exact: true })
        .click();
      await expect(page.locator("#bag-total")).toHaveText(
        "Sample total: $84.00 USD",
      );
      await page
        .getByRole("button", { name: "Remove size M", exact: true })
        .click();
      await expect(page.locator("#bag-count")).toHaveText("0");
      await page
        .getByRole("button", { name: "Close popup", exact: true })
        .click();
      await page
        .getByRole("button", {
          name: version === "b" ? "Review demo order" : "Add to demo bag",
          exact: true,
        })
        .click();
      await expect(page.locator("#bag-count")).toHaveText("2");
      if (version === "a")
        await page
          .getByRole("button", { name: "Review simulated checkout" })
          .click();
      await page
        .getByLabel("Fictional customer (demo only)")
        .selectOption("Demo Diver");
      await expect(page.locator("#checkout-items")).toContainText(
        "Size M · Quantity 2",
      );
      await expect(page.locator("#checkout-total")).toHaveText(
        "Sample total: $56.00 USD",
      );
      expect(
        (
          await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
            .analyze()
        ).violations,
      ).toEqual([]);
      await page.getByRole("button", { name: "Place simulated order" }).click();
      await expect(page.locator("#confirmation")).toBeVisible();
      await expect(page.locator("#order-customer")).toHaveText(
        `Fictional customer: Demo Diver / Version ${version.toUpperCase()}`,
      );
      const reference = (
        await page.locator("#order-reference").textContent()
      ).replace("Simulation reference: ", "");
      const orderTotal = await page.locator("#order-total").textContent();
      await page
        .getByRole("button", { name: "Copy reference and total" })
        .click();
      await expect(page.locator("#copy-status")).toContainText(
        /Copied reference and total|Copy manually/,
      );
      await page.reload();
      await expect(page.locator("#history-items")).toContainText(reference);
      await expect(page.locator("#history-items")).toContainText("$56.00 USD");
      // History must be discoverable without retaining the confirmation URL.
      const url = new URL(page.url());
      url.searchParams.delete("order");
      await page.goto(url.href);
      await expect(page.locator("#confirmation")).toBeHidden();
      await page
        .getByRole("button", {
          name: "View simulated order " + reference,
          exact: true,
        })
        .click();
      await expect(page.locator("#order-total")).toHaveText(orderTotal);
      await expect(page.locator("#order-reference")).toContainText(reference);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBeTruthy();
      const proof = {
        storage,
        version: version.toUpperCase(),
        reference,
        total: orderTotal,
        fakeCustomer: "Demo Diver",
        size: "M",
        quantity: 2,
        recoveredFromHistoryAfterReload: true,
        source: "AI-run Chromium check; not a learner or classmate observation",
      };
      await mkdir(".preview", { recursive: true });
      await writeFile(
        `.preview/ab-proof-${storage}-${version}.json`,
        JSON.stringify(proof, null, 2),
      );
    });
  }
}

test("A and B share identical product facts, promise and persuasion copy", async ({
  page,
}) => {
  const content = [];
  for (const version of ["a", "b"]) {
    await page.goto(`/?version=${version}&storage=browser`);
    content.push(
      await page.locator(".product-section, #styling").evaluateAll((elements) =>
        elements
          .map((element) => ({
            key: element.id || "product",
            text: (() => {
              const clone = element.cloneNode(true);
              clone
                .querySelectorAll("button")
                .forEach((button) => button.remove());
              return clone.textContent.replace(/\s+/g, " ").trim();
            })(),
          }))
          .sort((a, b) => a.key.localeCompare(b.key)),
      ),
    );
  }
  expect(content[0]).toEqual(content[1]);
});

test("earlier demo receipts are preserved and both versions share order history", async ({
  page,
}) => {
  const reference = "DW-FF501100CFA16410";
  await page.addInitScript(
    ({ reference }) => {
      if (!localStorage.getItem("deep-white:demo-order:v1:" + reference))
        localStorage.setItem(
          "deep-white:demo-order:v1:" + reference,
          JSON.stringify({
            reference,
            createdAt: 1796100000000,
            items: [{ size: "M", quantity: 2 }],
            unitPrice: 2800,
          }),
        );
    },
    { reference },
  );
  await page.goto("/?version=a&storage=browser");
  await expect(page.locator("#history-items")).toContainText(reference);
  await expect(page.locator("#history-items")).toContainText("$56.00 USD");
  await page.reload();
  await expect(page.locator("#history-items li")).toHaveCount(1);
  await page.getByRole("link", { name: "Version B", exact: true }).click();
  await expect(page.locator("#history-items")).toContainText(reference);
  await page.getByRole("radio", { name: "M", exact: true }).check();
  await page.locator("#product-quantity").fill("2");
  await page
    .getByRole("button", { name: "Review demo order", exact: true })
    .click();
  await expect(page.locator("#checkout")).toBeVisible();
  await expect(page.locator("#checkout-total")).toHaveText(
    "Sample total: $56.00 USD",
  );
  await page.getByRole("button", { name: "Place simulated order" }).click();
  await expect(page.locator("#history-items li")).toHaveCount(2);
});

test("browser storage failure gives feedback and keeps purchase disabled", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException("Storage blocked", "QuotaExceededError");
    };
  });
  await page.goto("/?version=b&storage=browser");
  await expect(page.locator("#bag-status")).toContainText(
    "Could not save in this browser",
  );
  await expect(
    page.getByRole("button", { name: "Review demo order", exact: true }),
  ).toBeDisabled();
  await expect(page.locator("#confirmation")).toBeHidden();
});

test("Build A/B record has working comparison links, usable narrow layout and no axe findings", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/build.html#build-ab");
  await expect(page.locator("#automated-proof li")).toHaveCount(4);
  for (const name of ["Try Version A", "Try Version B"])
    await expect(page.getByRole("link", { name, exact: true })).toBeVisible();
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
