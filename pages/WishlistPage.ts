import { expect, type Locator, type Page } from '@playwright/test';

export class WishlistPage {
  private readonly page: Page;
  private readonly wishlistHeading: Locator;
  private readonly cartCountLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.wishlistHeading = page.getByRole('heading', { name: 'Your Wishlist', exact: true });
    this.cartCountLink = page.getByRole('link', { name: /^Cart \d+$/ }).first();
  }

  async navigateToWishlist(): Promise<void> {
    await this.page.goto('/wishlist');
    await expect(this.wishlistHeading).toBeVisible();
  }

  async verifyProductInWishlist(productName: string): Promise<void> {
    await expect(this.page.getByRole('row').filter({ hasText: productName })).toBeVisible();
  }

  async removeProductIfPresent(productName: string): Promise<void> {
    await this.page.goto('/wishlist');
    const productRow = this.page.getByRole('row').filter({ hasText: productName });
    if (await productRow.count() > 0) {
      await productRow.getByRole('link').last().click();
      await expect(productRow).toHaveCount(0);
    }
  }

  async addProductToCart(productName: string): Promise<void> {
    const productRow = this.page.getByRole('row').filter({ hasText: productName });
    const previousCartLabel = await this.cartCountLink.innerText();
    await productRow.getByRole('link', { name: /Add to cart/i }).click();
    await expect(this.cartCountLink).not.toHaveText(previousCartLabel);
  }
}
