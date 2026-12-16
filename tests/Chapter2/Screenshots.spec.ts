import { test, expect } from '@playwright/test';

test('Screenshots in PW', async ({ page }) => {
  await page.goto('https://www.youtube.com/playlist?list=PLUeDIlio4THEgPRVJRqZRS8uw8hhVNQCM'); 

  //Element screenshot

  await page.locator('div').filter({ hasText: 'Play allPlaywright by Testers Talk ✅by Testers TalkPlaylist•82 videos•37,910' }).nth(1).screenshot({path : './screenshots/ElementSc.png'})

  //Page Screenshot

  await page.screenshot({path : './screenshots/pageSc.png'})



  // Full page Screenshot

  await page.screenshot({path :'./screenshots/fullScreen.png', fullPage: true})
  

//   await page.getByRole('link', { name: 'Playwright by Testers Talk YouTube · Testers Talk 30.9K+ followers' }).first().click()
}); 