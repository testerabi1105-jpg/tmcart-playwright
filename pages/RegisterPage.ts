import { expect, type Locator, type Page } from '@playwright/test';
import type { RegistrationData } from '../utils/testData';

export class RegisterPage {
  private readonly page: Page;
  private readonly nameInput: Locator;
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly passwordConfirmationInput: Locator;
  private readonly customerOption: Locator;
  private readonly termsAgreement: Locator;
  private readonly registerButton: Locator;
  private readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.getByPlaceholder('Your name', { exact: true });
    this.emailInput = page.getByPlaceholder('Your email address', { exact: true }).first();
    this.passwordInput = page.getByPlaceholder('Your password', { exact: true });
    this.passwordConfirmationInput = page.getByPlaceholder('Password confirmation', { exact: true });
    this.customerOption = page.getByText('I am a customer', { exact: true });
    this.termsAgreement = page.getByText('I agree to terms & Policy.', { exact: true });
    this.registerButton = page.getByRole('button', { name: 'Register', exact: true });
    this.successMessage = page.getByText('Registered successfully!', { exact: true });
  }

  async fillRegistrationDetails(details: RegistrationData): Promise<void> {
    await this.nameInput.fill(details.name);
    await this.emailInput.fill(details.email);
    await this.passwordInput.fill(details.password);
    await this.passwordConfirmationInput.fill(details.password);
    await this.customerOption.click();
    await this.termsAgreement.click();
  }

  async submitRegistration(): Promise<void> {
    await this.registerButton.click();
  }

  async verifyRegistrationSuccess(): Promise<void> {
    await expect(this.successMessage).toBeVisible();
    await expect(this.page).toHaveURL(`${this.page.url().split('/').slice(0, 3).join('/')}/`);
  }
}
