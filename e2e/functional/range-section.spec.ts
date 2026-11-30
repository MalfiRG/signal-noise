import { test, expect, type Page } from "@playwright/test";
import { skipHeroCascadeViaInitScript } from "../fixtures/visual-determinism";

const AREAS = ["testing", "automation", "devops", "ai-tooling"] as const;

async function openSettledHome(page: Page): Promise<void> {
  await skipHeroCascadeViaInitScript(page);
  await page.goto("/");
  await expect(page.locator("[data-testid='hero-phase3']")).toBeVisible();
}

async function expectPanelsSettled(page: Page): Promise<void> {
  for (const id of AREAS) {
    const panel = page.getByTestId(`range-panel-${id}`);
    await expect(panel).toBeVisible();
    await expect(panel.locator("..")).toHaveCSS("opacity", "1");
  }
}

test.describe("Range section", () => {
  test("sits below the fold on load", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await openSettledHome(page);
    await expect(page.getByTestId("range-section")).toBeAttached();
    await expect(page.getByTestId("range-section")).not.toBeInViewport();
  });

  test("shows four settled panels after scrolling", async ({ page }) => {
    await openSettledHome(page);
    await page.getByTestId("range-section").scrollIntoViewIfNeeded();
    await expect(page.getByTestId("range-section")).toBeInViewport();
    await expectPanelsSettled(page);
  });

  test("shows four settled panels on a phone", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await openSettledHome(page);
    for (const id of AREAS) {
      const panel = page.getByTestId(`range-panel-${id}`);
      await panel.scrollIntoViewIfNeeded();
      await expect(panel).toBeInViewport();
      await expect(panel.locator("..")).toHaveCSS("opacity", "1");
    }
  });

  test("has an h2 followed by four h3 labels", async ({ page }) => {
    await openSettledHome(page);
    const section = page.getByTestId("range-section");
    await expect(section.getByRole("heading", { level: 2 })).toHaveText("WHAT I BUILD");
    await expect(section.getByRole("heading", { level: 3 })).toHaveText([
      "TESTING",
      "AUTOMATION",
      "DEVOPS",
      "AI TOOLING",
    ]);
  });

  for (const [id, route] of [
    ["testing", "/how-i-do-it"],
    ["automation", "/projects"],
    ["devops", "/skills"],
    ["ai-tooling", "/blog"],
  ] as const) {
    test(`${id} panel link opens ${route}`, async ({ page }) => {
      await openSettledHome(page);
      await page.getByTestId(`range-link-${id}`).click();
      await expect(page).toHaveURL(new RegExp(`${route}$`));
    });
  }

  test("panels are fully visible with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await openSettledHome(page);
    await page.getByTestId("range-section").scrollIntoViewIfNeeded();
    await expectPanelsSettled(page);
  });

  test("Back from a panel link returns to a settled homepage", async ({ page }) => {
    await openSettledHome(page);
    await page.getByTestId("range-link-testing").click();
    await expect(page).toHaveURL(/\/how-i-do-it$/);
    await page.goBack();
    await expect(page.locator("[data-testid='hero-phase3']")).toBeVisible();
    await expect(page.getByTestId("range-section")).toBeAttached();
    await page.getByTestId("range-section").scrollIntoViewIfNeeded();
    await expectPanelsSettled(page);
  });
});
