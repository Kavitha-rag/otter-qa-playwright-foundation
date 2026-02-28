import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';


  test('User should login successfully', async ({ page }) => {
   
    const loginPage = new LoginPage(page);

    console.log('EMAIL:', process.env.TEST_EMAIL);
   
    if (!process.env.TEST_EMAIL || !process.env.TEST_PASSWORD) {
      throw new Error('Missing TEST_EMAIL / TEST_PASSWORD in environment');
    }

    //Navigate to the login page
    await loginPage.navigate();
    await page.waitForTimeout(5000);
    //Click on the other ways to login button
    await loginPage.clickOtherWaystoLogin();
    await page.waitForTimeout(5000);
    //Login with the email and password
    await loginPage.login(process.env.TEST_EMAIL, process.env.TEST_PASSWORD);
    console.log("user logged in successfully");
  });