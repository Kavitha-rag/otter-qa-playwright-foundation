# otter-qa-playwright-foundation
Internal Playwright + TypeScript learning repository to enable QA engineers in test automation.

1# Playwright Architecture : /Playwright architecture.png

2# Playwright Project Structure :

        my-playwright-project
        │
        ├── tests/
        │   ├── login.spec.ts
        │
        ├── pages/
        │   ├── loginPage.ts
        │
        ├── fixtures/
        ├── playwright.config.ts
        ├── package.json
        └── README.md

        
3# Playwright Core Concepts

    1️⃣ Locators & UI Interactions
    2️⃣ Auto-Waiting
    3️⃣ Smart Assertions
    4️⃣ Fixtures
    5️⃣ Test Hooks
    6️⃣ Page Object Model (POM)
    

1️⃣ Locators &  UI Interactions:
    A locator is a way to find and interact with elements on a webpage & Playwright provides powerful methods to interact with UI elements.

Ex:
// getByRole()
await page.getByRole('button', { name: 'Submit' }).click();

// getByLabel()
await page.getByLabel('Password').fill('Admin@123');

// getByPlaceholder()
await page.getByPlaceholder('Enter your username').fill('kavitha');

// getByText()
await page.getByText('Welcome Back').click();

// getByAltText()
await page.getByAltText('Company Logo').click();

// getByTitle()
await page.getByTitle('Settings').click();

// getByTestId() 
await page.getByTestId('login-button').click();

// locator() → CSS Selector
await page.locator('#email').fill('test@example.com');
await page.locator('#terms').check();

// locator() → XPath
await page.locator('//input[@name="username"]').fill('admin');


await page.locator('#tool').selectOption('Typescript'); //Dropdown
await page.locator('#profilePic').setInputFiles('profile.png'); //Upload a file

 2️⃣ Auto-Waiting
 Playwright automatically waits before performing actions.
 Before clicking, Playwright ensures the element is: Attached to DOM , Visible, Enabled & Stable.
 No need to manually add sleeps like: await page.waitForTimeout(5000);

 3️⃣ Smart Assertions
 Playwright’s expect() automatically retries until:
        Condition becomes true ✅
        Timeout happens ❌
Example:
await expect(page.getByText('Login Successful')).toBeVisible();
await expect(page).toHaveURL(/dashboard/);

Common Smart Assertions
    1. toBeVisible()
    2. toHaveText()
    3. toHaveURL()
    4. toBeChecked()
    5. toBeEnabled()
    6. toHaveCount()

4️⃣ Fixtures
A fixture is a reusable setup environment that provides data, objects, or state to your tests.
Ex: 
test('Login as admin', async ({ page }) => {
});

5️⃣ Test Hooks
Test Hooks are special functions that run:

✅ Before all tests
✅ After all tests
✅ Before each test
✅ After each test

Example:
import { test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://example.com/login');
});

test.afterEach(async ({ page }) => {
  console.log('Test completed');
});

6️⃣ Page Object Model (POM)
Keeps locators separate from tests
Improves maintainability
Reduces code duplication
Makes framework scalable

Ex : test - login.spec.ts
     page object class - loginPage.ts