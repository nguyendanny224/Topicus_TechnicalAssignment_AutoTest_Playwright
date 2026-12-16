import type { Locator, Page } from '@playwright/test';

export class Footer {
  readonly copyright: Locator;

  constructor(page: Page) {
    this.copyright = page.getByRole('contentinfo');
  }
}
