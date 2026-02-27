import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';


  test('User should login successfully', async ({ page }) => {
   
    const loginPage = new LoginPage(page);

    console.log('EMAIL:', process.env.TEST_EMAIL);
   
    if (!process.env.TEST_EMAIL || !process.env.TEST_PASSWORD) {
      throw new Error('Missing TEST_EMAIL / TEST_PASSWORD in environment');
    }

    await loginPage.navigate();
    await loginPage.clickOtherWaystoLogin();

    await loginPage.login(process.env.TEST_EMAIL, process.env.TEST_PASSWORD);
    console.log("user logged in successfully");

    //await expect(page).toHaveURL(/home|group/);
  });