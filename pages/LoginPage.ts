import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly otherWaystoLogin: Locator;
  readonly emailInput: Locator;
  readonly signInButton: Locator;
  readonly passwordInput: Locator;
  readonly nextButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.otherWaystoLogin = page.getByRole('button', { name: /other ways to log in/i });

    this.emailInput = page.getByRole('textbox', { name: /email/i });
    this.signInButton = page.getByRole('button', { name: /sign in/i });

    this.passwordInput = page.getByRole('textbox', { name: /password/i });
    this.nextButton = page.getByRole('button', { name: /next/i });
  }

  async navigate() {
    await this.page.goto('/login');
  }

  async clickOtherWaystoLogin() {
    await expect(this.otherWaystoLogin).toBeVisible();
    await this.otherWaystoLogin.click();
  }

  async login(email: string, password: string) {
    //Wait for the email input to be visible
    await expect(this.emailInput).toBeVisible({ timeout: 5000 });
    await this.emailInput.fill(email);
    console.log("email filled");
    await this.signInButton.click();  
    console.log("sign in button clicked");
    //Wait for the password input to be visible
    await expect(this.passwordInput).toBeVisible({ timeout: 10000 });
    await this.passwordInput.fill(password);
    console.log("password filled");
    //Wait for the next button to be visible
    await expect(this.nextButton).toBeVisible({ timeout: 10000 });
    await this.nextButton.click();
    console.log("next button clicked");
    //await expect(this.page).toHaveURL(/home|dashboard/);
  }
}