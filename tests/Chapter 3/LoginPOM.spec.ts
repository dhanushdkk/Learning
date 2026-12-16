// import { test, expect } from "@playwright/test";
// import { LoginPage } from "../../Pages/LoginPage";
// test.only("Login HRM", async ({ page }) => {
//   const loginPage = new LoginPage(page);

//   await loginPage.goto();
//   await loginPage.login('Admin','admin123');
//   // await loginPage.
//   await page.waitForTimeout(20000)
// });
 




import{test, expect} from '@playwright/tests'
import{LoginPage} from '../../Pages/LoginPage'

test('Login Hrm', async(page)=>{
  const loginPage = LoginPage(page)

  await loginPage.goto()
  await loginPage.login('Admin', 'admin123')

})