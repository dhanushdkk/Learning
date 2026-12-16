import { test, expect } from "@playwright/test";

test("my First test", async ({ page }) => {
  await page.goto("https://www.youtube.com/");

  //   await page.getByRole('button', { name: 'Guide' }).click({button: 'left'})

  //   await page.getByRole('button', { name: 'Guide' }).click({button: 'middle'})

  //   await page.getByRole('button', { name: 'Guide' }).click({button: 'right'})

  //   await page.getByRole('button', { name: 'Guide' }).click({button: 'left'})

  await page.getByLabel("Search with your voice").hover();
});
