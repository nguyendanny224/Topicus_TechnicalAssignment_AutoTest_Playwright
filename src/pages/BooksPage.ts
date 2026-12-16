import type { Locator, Page } from '@playwright/test';
import { ROUTES } from '../utils/constants';
import { BasePage } from './BasePage';

export class BooksPage extends BasePage {
  protected readonly path = ROUTES.books;
  readonly searchBox: Locator;
  readonly bookLinks: Locator;

  constructor(page: Page) {
    super(page);
    this.searchBox = page.locator('#searchBox');
    this.bookLinks = page.getByRole('table').getByRole('link');
  }

  async search(term: string): Promise<void> {
    // Text typed before the books arrive does not filter the list.
    await this.bookLinks.first().waitFor();
    await this.searchBox.fill(term);
  }
}
