import { test, expect } from "@playwright/test";

test("date Picker", async ({ page }) => {
  await page.goto("https://jqueryui.com/datepicker/");

  const iframe = page.frameLocator("[class=demo-frame]");

  //Hardcoded date

  //   await iframe.locator('[id="datepicker"]').fill('08/12/2025')

  // Handle Dynamic date

//   await iframe.locator('[id="datepicker"]').click();
//   await iframe.locator(".ui-datepicker-today").click();

  // Handle past date

  await iframe.locator('[id="datepicker"]').click();
  await iframe.locator('[title="Prev"]').click();
  await iframe.locator('text="15"').click();

});
await page.getByRole('combobox', { name: 'Search' }).press('Enter');