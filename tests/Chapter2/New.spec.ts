import{test, expect} from "@playwright/test"

// test('Login', async({page})=>{

//     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
//     await page.getByRole('textbox', { name: 'Username' }).fill('Admin')
//     await page.getByPlaceholder('Password').fill('admin123')
//     await page.getByRole('button', { name: 'Login' }).click()
//     await page.waitForTimeout(2000)
// })


// import { test, expect } from '@playwright/test';
import path from 'path';

test('UST - Search job and fill application form', async ({ page }) => {

    // 1. Open UST
    await page.goto('https://www.ust.com/en');

    // 2. Click Careers
    await page.getByRole('link', { name: 'Careers' }).click();

    await expect(page).toHaveURL(/careers/);

    // 3. Click Search our open roles
    await page.getByRole('link', {
        name: /Search our open roles/i
    }).click();

    // 4. Wait for job search page
    await page.waitForLoadState('domcontentloaded');

    // 5. Search for testing
    const searchBox = page.getByPlaceholder(/search|keyword/i);

    await searchBox.fill('testing');

    // 6. Select India
    await page.getByText('India', { exact: true }).click();

    // 7. Select Bengaluru
    await page.getByText('Bengaluru', { exact: true }).click();

    // 8. Verify results are displayed
    const jobResults = page.locator('[data-testid="job-result"]');

    await expect(jobResults.first()).toBeVisible();

    // 9. Click first job
    await jobResults.first().click();

    // 10. Verify job details
    await expect(
        page.getByRole('button', { name: /Apply now/i })
    ).toBeVisible();

    // 11. Click Apply Now
    await page.getByRole('button', {
        name: /Apply now/i
    }).click();

    // 12. Wait for application page
    await page.waitForLoadState('domcontentloaded');

    // 13. Accept privacy policy
    await page.getByRole('button', {
        name: /I Agree/i
    }).click();

    // 14. Verify application form
    await expect(
        page.getByText('Personal Details')
    ).toBeVisible();

});