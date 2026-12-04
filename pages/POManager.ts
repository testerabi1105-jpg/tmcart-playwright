import type { Page } from '@playwright/test';
import { CartPage } from './CartPage';
import { CheckoutPage } from './CheckoutPage';
import { HomePage } from './HomePage';
import { LoginPage } from './LoginPage';
import { ProductDetailsPage } from './ProductDetailsPage';
import { RegisterPage } from './RegisterPage';
import { ShopPage } from './ShopPage';
import { WishlistPage } from './WishlistPage';

export class POManager {
  private readonly homePage: HomePage;
  private readonly registerPage: RegisterPage;
  private readonly loginPage: LoginPage;
  private readonly shopPage: ShopPage;
  private readonly productDetailsPage: ProductDetailsPage;
  private readonly cartPage: CartPage;
  private readonly wishlistPage: WishlistPage;
  private readonly checkoutPage: CheckoutPage;

  constructor(page: Page) {
    this.homePage = new HomePage(page);
    this.registerPage = new RegisterPage(page);
    this.loginPage = new LoginPage(page);
    this.shopPage = new ShopPage(page);
    this.productDetailsPage = new ProductDetailsPage(page);
    this.cartPage = new CartPage(page);
    this.wishlistPage = new WishlistPage(page);
    this.checkoutPage = new CheckoutPage(page);
  }

  getHomePage(): HomePage {
    return this.homePage;
  }

  getRegisterPage(): RegisterPage {
    return this.registerPage;
  }

  getLoginPage(): LoginPage {
    return this.loginPage;
  }

  getShopPage(): ShopPage {
    return this.shopPage;
  }

  getProductDetailsPage(): ProductDetailsPage {
    return this.productDetailsPage;
  }

  getCartPage(): CartPage {
    return this.cartPage;
  }

  getWishlistPage(): WishlistPage {
    return this.wishlistPage;
  }

  getCheckoutPage(): CheckoutPage {
    return this.checkoutPage;
  }
}
