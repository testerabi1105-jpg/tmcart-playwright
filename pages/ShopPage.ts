import { expect, type Locator, type Page } from '@playwright/test';

export class ShopPage {
  private readonly page: Page;
  private readonly appleProductLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.appleProductLink = page.getByRole('link', { name: 'Apple', exact: true }).first();
  }

  async navigateToShop(): Promise<void> {
    await this.page.goto('/products');
    await expect(this.page).toHaveURL(`${this.page.url().split('/').slice(0, 3).join('/')}/products`);
    await expect(this.appleProductLink).toBeVisible();
  }

  async openProduct(productName: string): Promise<void> {
    await this.page.getByRole('link', { name: productName, exact: true }).first().click();
  }
}
