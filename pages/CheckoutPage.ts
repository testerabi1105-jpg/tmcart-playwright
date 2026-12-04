import { expect, type Locator, type Page } from '@playwright/test';
import type { CheckoutData } from '../utils/testData';

export class CheckoutPage {
  private readonly page: Page;
  private readonly fullNameInput: Locator;
  private readonly emailInput: Locator;
  private readonly phoneInput: Locator;
  private readonly stateInput: Locator;
  private readonly cityInput: Locator;
  private readonly addressInput: Locator;
  private readonly zipCodeInput: Locator;
  private readonly shippingInformationUrlInput: Locator;
  private readonly checkoutButton: Locator;
  private readonly orderConfirmation: Locator;
  private readonly codDescription: Locator;

  constructor(page: Page) {
    this.page = page;
    this.fullNameInput = page.getByPlaceholder('Full Name', { exact: true });
    this.emailInput = page.getByPlaceholder('Email', { exact: true });
    this.phoneInput = page.getByPlaceholder('Phone ', { exact: true });
    this.stateInput = page.getByPlaceholder('State', { exact: true });
    this.cityInput = page.getByPlaceholder('City', { exact: true });
    this.addressInput = page.getByPlaceholder('Address', { exact: true });
    this.zipCodeInput = page.getByPlaceholder('Zip code', { exact: true });
    this.shippingInformationUrlInput = page.locator('#save-shipping-information-url');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout', exact: true });
    this.orderConfirmation = page.getByRole('heading', { name: 'Your order is successfully placed', exact: true });
    this.codDescription = page.getByText(
      'Please pay money directly to the postman, if you choose cash on delivery method (COD).',
      { exact: true },
    );
  }

  async fillShippingInformation(details: CheckoutData): Promise<void> {
    const saveUrl = await this.shippingInformationUrlInput.inputValue();
    const saveResponse = this.page.waitForResponse(
      (response) => response.url().startsWith(saveUrl) && response.request().method() === 'POST',
      { timeout: 15_000 },
    );
    await this.fullNameInput.fill(details.fullName);
    await this.emailInput.fill(details.email);
    await this.phoneInput.fill(details.phone);
    await this.stateInput.fill(details.state);
    await this.cityInput.fill(details.city);
    await this.addressInput.fill(details.address);
    await this.zipCodeInput.fill(details.zipCode);
    await saveResponse;
    await this.verifyShippingInformation(details);
  }

  async verifyShippingInformation(details: CheckoutData): Promise<void> {
    await expect(this.fullNameInput).toHaveValue(details.fullName);
    await expect(this.emailInput).toHaveValue(details.email);
    await expect(this.phoneInput).toHaveValue(details.phone);
    await expect(this.stateInput).toHaveValue(details.state);
    await expect(this.cityInput).toHaveValue(details.city);
    await expect(this.addressInput).toHaveValue(details.address);
    await expect(this.zipCodeInput).toHaveValue(details.zipCode);
  }

  async selectCashOnDelivery(): Promise<void> {
    const codRadio = this.page.locator('#payment_cod');
    await this.page.locator('label[for="payment_cod"]').click();
    await expect(codRadio).toBeChecked();
    await expect(this.page.locator('#payment_razorpay')).not.toBeChecked();
    await expect(this.codDescription).toBeVisible();
  }

  async submitOrder(): Promise<void> {
    await this.checkoutButton.click();
  }

  async verifyOrderConfirmation(): Promise<void> {
    await expect(this.orderConfirmation).toBeVisible();
  }
}
