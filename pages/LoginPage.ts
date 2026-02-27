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
    await this.page.goto('https://qa.otter.ai/login');
  }

  async clickOtherWaystoLogin() {
    await expect(this.otherWaystoLogin).toBeVisible();
    await this.otherWaystoLogin.click();
  }

  async login(email: string, password: string) {
    await expect(this.emailInput).toBeVisible();
    await this.emailInput.fill(email);
    await this.signInButton.click();

    await expect(this.passwordInput).toBeVisible();
    await this.passwordInput.fill(password);
    
    await expect(this.nextButton).toBeVisible();
    await this.nextButton.click();
    //await expect(this.page).toHaveURL(/home|dashboard/);
  }
}