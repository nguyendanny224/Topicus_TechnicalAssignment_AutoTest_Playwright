import type { Page } from '@playwright/test';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';

export abstract class BasePage {
  readonly header: Header;
  readonly footer: Footer;
  protected abstract readonly path: string;

  constructor(readonly page: Page) {
    this.header = new Header(page);
    this.footer = new Footer(page);
  }

  async open(): Promise<void> {
    await this.page.goto(this.path, { waitUntil: 'domcontentloaded' });
  }
}
