import type { Page } from '@playwright/test';

export class HomePage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async goToRegistration(): Promise<void> {
    await this.page.goto('/register');
  }
}
