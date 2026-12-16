import { test, expect } from '@playwright/test';

test('my First test', async ({ page }) => {
  await page.goto('https://www.youtube.com/')

//   await page.getByRole('combobox', { name: 'Search' }).click()
  
//   await page.getByRole('combobox', { name: 'Search' }).fill('Doomsday')

//   await page.getByRole('combobox', { name: 'Search' }).press('Enter')

//   await page.getByRole('combobox', { name: 'Search' }).press('Control+A')

//   await page.getByRole('combobox', { name: 'Search' }).press('Delete')

  //Using Tab Key

  await page.getByRole('combobox', { name: 'Search' }).click()

  await page.getByRole('combobox', { name: 'Search' }).press('Tab')

  await page.getByRole('combobox', { name: 'Search' }).press('Tab')

  await page.getByRole('combobox', { name: 'Search' }).press('Enter')










//   await page.getByRole('button', { name: 'Guide' }).click({button: 'left'})

//   await page.getByRole('button', { name: 'Guide' }).click({button: 'middle'})

//   await page.getByRole('button', { name: 'Guide' }).click({button: 'right'})

//   await page.getByRole('button', { name: 'Guide' }).click({button: 'left'})

  await page.getByLabel('Search with your voice').hover()

});

