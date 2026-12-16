import { test, expect } from '@playwright/test';

test('reocrd at cursor', async ({ page }) => {
  await page.goto('https://www.google.com');
  await page.getByLabel('Search',{exact : true}).fill('Playwright by testers talk')
  await page.getByLabel('Search',{exact : true}).press('Enter') 

  await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube · Testers Talk 30.9K+ followers' }).first().click()
  await expect(page).toHaveTitle('Playwright by Testers Talk ✅ - YouTube')


  await expect(page.getByRole('link', { name: '#1 Playwright Tutorial Full' })).toBeVisible();
  await expect(page.getByRole('link', { name: '#2 Playwright API Testing' })).toBeVisible();
  await expect(page.getByLabel('#1 Playwright Tutorial Full Course 2026 | Playwright Testing Tutorial', { exact: true }).getByLabel('#1 Playwright Tutorial Full')).toContainText('#1 Playwright Tutorial Full Course 2026 | Playwright Testing Tutorial');
  await expect(page.getByLabel('#2 Playwright API Testing Tutorial Crash Course 2024', { exact: true }).getByLabel('#2 Playwright API Testing')).toContainText('#2 Playwright API Testing Tutorial Crash Course 2024');

});