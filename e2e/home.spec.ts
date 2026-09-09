import { test, expect } from "@playwright/test";

test("homepage shows the map directly", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Legenda")).toBeVisible();
  await expect(page.locator("canvas")).toBeVisible();

  await page.getByRole("link", { name: "Inloggen" }).click();
  await expect(page).toHaveURL(/\/sign-in/);
  await expect(page.locator("input").first()).toBeVisible();
});
