import { expect, type Locator, type Page } from '@playwright/test';

export class CartPage {
  private readonly page: Page;
  private readonly cartHeading: Locator;
  private readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartHeading = page.getByRole('heading', { name: 'Your Cart', exact: true });
    this.checkoutButton = page.getByRole('button', { name: /Proceed To Checkout/i });
  }

  async navigateToCart(): Promise<void> {
    await this.page.goto('/cart');
    await expect(this.cartHeading).toBeVisible();
  }

  async verifyProductInCart(productName: string, quantity?: number): Promise<void> {
    const productRow = this.page.getByRole('row').filter({ hasText: productName });
    await expect(productRow).toBeVisible();
    if (quantity !== undefined) {
      await expect(productRow.getByRole('spinbutton')).toHaveValue(String(quantity));
    }
  }

  async removeProduct(productName: string): Promise<void> {
    const productRow = this.page.getByRole('row').filter({ hasText: productName });
    await productRow.getByRole('link').last().click();
  }

  async removeProductIfPresent(productName: string): Promise<void> {
    const productRow = this.page.getByRole('row').filter({ hasText: productName });
    if (await productRow.count() > 0) {
      await productRow.getByRole('link').last().click();
      await expect(productRow).toHaveCount(0);
    }
  }

  async verifyProductRemoved(productName: string): Promise<void> {
    await expect(this.page.getByRole('row').filter({ hasText: productName })).toHaveCount(0);
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
