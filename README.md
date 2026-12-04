# TMCart Playwright TypeScript Tests

End-to-end browser tests for the TMCart e-commerce site using Playwright, TypeScript, and the Page Object Model. All page objects are constructed through `POManager`.

## Prerequisites

- Node.js 20 or later
- npm

## Setup

```bash
npm install
npx playwright install
```

## Run tests

```bash
npx playwright test
```

The registration project runs before the login and business-flow project. It creates a unique customer and writes credentials to `utils/credentials.json`; that file is ignored by Git. Tests run in headed Chromium with one worker.

Open the HTML report after a run:

```bash
npx playwright show-report
```

Type-check the project:

```bash
npm run typecheck
```

## Folder structure

```text
pages/
  HomePage.ts
  RegisterPage.ts
  LoginPage.ts
  ShopPage.ts
  ProductDetailsPage.ts
  CartPage.ts
  WishlistPage.ts
  CheckoutPage.ts
  POManager.ts
tests/
  register.spec.ts
  loginAndBusinessFlow.spec.ts
utils/
  testData.ts
  credentials.json  # generated locally and ignored by Git
playwright.config.ts
```
