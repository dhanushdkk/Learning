import { test, expect } from "@playwright/test";

test("Locators in PW", async ({ page }) => {
  //   await page.goto('https://github.com/dhanushdkk/');

  //ByRole
  // await page.getByRole('link',{name: 'Sign in'}).click()

  //By label
  //  await page.getByLabel('Homepage',{exact:true}).click()

  // By Alt Text
  //  await page.getByAltText("View dhanushdkk's full-sized avatar").click()

  //By TestID

  // For using this test id we need the config of testIdAttribute:'data-tab-item'

  // await page.getByTestId('repositories').first().click()

  // by Text

  //  await page.getByText('Sign Up').first().click()

  // By Placeholder, CSS, Xpath

  await page.goto("https://www.youtube.com/@testerstalk");

  // await page.getByPlaceholder('Search').fill('Playwright')

  // By using Xpath

  // await page.locator('//input[@name="search_query"]').fill('testers talk')

  //by using css selector D/b Xpath and the css is In CSS selec we ddnt need to add // and @
  await page
    .locator('input[name="search_query"]')
    .first()
    .fill("Plaaywright chapter 2");

  //by Title

  await page.getByTitle("Search").click();

  await page.waitForTimeout(2000);
});
