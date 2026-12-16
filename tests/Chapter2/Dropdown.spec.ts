import { test, expect } from '@playwright/test';

test('Dropdown', async ({ page }) => {
  await page.goto('https://www.facebook.com');
  
  await page.getByRole('link',{name : 'Create new account'}).click()

  
  await page.getByLabel('Select month').locator('div').filter({ hasText: /^Month$/ }).click()
  await page.getByText('May', { exact: true }).click();


});