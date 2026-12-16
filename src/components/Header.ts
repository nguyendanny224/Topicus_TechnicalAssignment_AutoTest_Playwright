import type { Locator, Page } from '@playwright/test';

export class Header {
  readonly logo: Locator;

  constructor(page: Page) {
    this.logo = page.getByRole('banner').getByRole('link');
  }
}
