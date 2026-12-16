import { test, expect } from '@playwright/test';

test('my First test', async ({ page }) => {
  await page.goto('https://www.youtube.com');
  await page.getByLabel('Search',{exact : true}).fill('Playwright by testers talk')
  await page.getByLabel('Search',{exact : true}).press('Enter') 

  await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube · Testers Talk 30.9K+ followers' }).first().click()
  await expect(page).toHaveTitle('Playwright by Testers Talk ✅ - YouTube')
});