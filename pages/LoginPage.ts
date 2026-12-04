import { expect, type Locator, type Page } from '@playwright/test';
import { appBaseUrl, type UserCredentials } from '../utils/testData';

export class LoginPage {
  private readonly page: Page;
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly logoutLink: Locator;
  private readonly accountGreeting: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByPlaceholder('Username or Email*', { exact: true });
    this.passwordInput = page.getByPlaceholder('Your password*', { exact: true });
    this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    this.logoutLink = page.getByRole('link', { name: 'Logout', exact: true });
    this.accountGreeting = page.getByRole('heading', { name: /Hello/ });
  }

  async navigateToLogin(): Promise<void> {
    await this.page.goto('/login');
    if (await this.logoutLink.isVisible()) {
      await this.logoutLink.click();
      await this.page.goto('/login');
    }
  }

  async login(credentials: UserCredentials): Promise<void> {
    await this.emailInput.fill(credentials.email);
    await this.passwordInput.fill(credentials.password);
    await this.loginButton.click();
  }

  async verifyLoginSuccess(): Promise<void> {
    await this.page.goto('/customer/overview');
    await expect(this.page).toHaveURL(`${appBaseUrl}/customer/overview`);
    await expect(this.accountGreeting).toBeVisible();
  }

  async verifyCredentialError(message: string): Promise<void> {
    await expect(this.page.getByText(message, { exact: true }).last()).toBeVisible();
  }

  async submitEmptyCredentials(): Promise<string> {
    await this.emailInput.fill('');
    await this.passwordInput.fill('');
    await this.loginButton.click();
    return this.emailInput.evaluate((input) => (input as HTMLInputElement).validationMessage);
  }

  async submitWithMissingPassword(email: string): Promise<string> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill('');
    await this.loginButton.click();
    return this.passwordInput.evaluate((input) => (input as HTMLInputElement).validationMessage);
  }
}
