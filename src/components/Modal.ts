import type { Locator, Page } from '@playwright/test';

export class Modal {
  readonly root: Locator;
  readonly title: Locator;

  constructor(private readonly page: Page) {
    this.root = page.getByRole('dialog');
    this.title = this.root.locator('.modal-title');
  }

  valueOf(label: string): Locator {
    // `has` must be built from the page, not from `root`, or it is searched inside the row twice.
    return this.root
      .getByRole('row')
      .filter({ has: this.page.getByRole('cell', { name: label, exact: true }) })
      .getByRole('cell')
      .nth(1);
  }
}
