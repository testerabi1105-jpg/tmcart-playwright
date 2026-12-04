import { expect, type Locator, type Page } from '@playwright/test';

export class ProductDetailsPage {
  private readonly page: Page;
  private readonly quantityInput: Locator;
  private readonly addToCartButton: Locator;
  private readonly addToWishlistLink: Locator;
  private readonly cartCountLink: Locator;
  private readonly wishlistCountLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.quantityInput = page.getByRole('spinbutton');
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
    this.addToWishlistLink = page.getByRole('link', { name: 'Add To Wishlist' });
    this.cartCountLink = page.getByRole('link', { name: /^Cart \d+$/ }).first();
    this.wishlistCountLink = page.getByRole('link', { name: /^Wishlist \d+$/ }).first();
  }

  async verifyProductDetails(productName: string): Promise<void> {
    await expect(this.page.getByRole('heading', { name: productName, exact: true })).toBeVisible();
  }

  async setQuantity(quantity: number): Promise<void> {
    await this.quantityInput.fill(String(quantity));
  }

  async addToCart(): Promise<void> {
    const previousCartLabel = await this.cartCountLink.innerText();
    await this.addToCartButton.click();
    await expect(this.cartCountLink).not.toHaveText(previousCartLabel);
  }

  async addToWishlist(): Promise<void> {
    const previousWishlistLabel = await this.wishlistCountLink.innerText();
    await this.addToWishlistLink.click();
    await expect(this.wishlistCountLink).not.toHaveText(previousWishlistLabel, { timeout: 10_000 });
  }
}
