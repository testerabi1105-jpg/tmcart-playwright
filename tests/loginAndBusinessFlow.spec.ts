import { expect, test } from '@playwright/test';
import { POManager } from '../pages/POManager';
import { createCheckoutData, readCredentials, testData } from '../utils/testData';

test.describe('Login', () => {
  test('Login', async ({ page }) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    const credentials = await readCredentials();

    await loginPage.navigateToLogin();
    await loginPage.login(credentials);
    await loginPage.verifyLoginSuccess();

    await loginPage.navigateToLogin();
    await loginPage.login({ email: credentials.email, password: testData.invalidPassword });
    await loginPage.verifyCredentialError(testData.loginErrorMessage);

    await loginPage.navigateToLogin();
    await loginPage.login({ email: testData.invalidEmail, password: credentials.password });
    await loginPage.verifyCredentialError(testData.loginErrorMessage);

    await loginPage.navigateToLogin();
    expect(await loginPage.submitEmptyCredentials()).toBe(testData.requiredFieldMessage);
    expect(await loginPage.submitWithMissingPassword(credentials.email)).toBe(testData.requiredFieldMessage);
  });
});

test.describe('Business flow', () => {
  test.beforeEach(async ({ page }) => {
    const poManager = new POManager(page);
    const credentials = await readCredentials();
    const loginPage = poManager.getLoginPage();

    await loginPage.navigateToLogin();
    await loginPage.login(credentials);
    await loginPage.verifyLoginSuccess();
  });

  test('Business flow', async ({ page }) => {
    const poManager = new POManager(page);
    const { cart: cartProduct, wishlist: wishlistProduct } = testData.products;

    await poManager.getCartPage().navigateToCart();
    await poManager.getCartPage().removeProductIfPresent(cartProduct);
    await poManager.getCartPage().removeProductIfPresent(wishlistProduct);
    await poManager.getWishlistPage().removeProductIfPresent(wishlistProduct);

    await poManager.getShopPage().navigateToShop();
    await poManager.getShopPage().openProduct(cartProduct);
    await poManager.getProductDetailsPage().verifyProductDetails(cartProduct);
    await poManager.getProductDetailsPage().setQuantity(testData.cartQuantity);
    await poManager.getProductDetailsPage().addToCart();
    await poManager.getCartPage().navigateToCart();
    await poManager.getCartPage().verifyProductInCart(cartProduct, testData.cartQuantity);
    await poManager.getCartPage().removeProduct(cartProduct);
    await poManager.getCartPage().verifyProductRemoved(cartProduct);

    await poManager.getShopPage().navigateToShop();
    await poManager.getShopPage().openProduct(wishlistProduct);
    await poManager.getProductDetailsPage().verifyProductDetails(wishlistProduct);
    await poManager.getProductDetailsPage().addToWishlist();
    await poManager.getWishlistPage().navigateToWishlist();
    await poManager.getWishlistPage().verifyProductInWishlist(wishlistProduct);
    await poManager.getWishlistPage().addProductToCart(wishlistProduct);
    await poManager.getCartPage().navigateToCart();
    await poManager.getCartPage().verifyProductInCart(wishlistProduct);
    await poManager.getCartPage().proceedToCheckout();

    const checkoutPage = poManager.getCheckoutPage();
    const checkoutData = createCheckoutData((await readCredentials()).email);
    await checkoutPage.fillShippingInformation(checkoutData);
    await checkoutPage.selectCashOnDelivery();
    await checkoutPage.submitOrder();
    await checkoutPage.verifyOrderConfirmation();
  });
});
