import { test as base } from '@playwright/test';
import { BooksPage } from '../pages/BooksPage';
import { LoginPage } from '../pages/LoginPage';
import { PracticeFormPage } from '../pages/PracticeFormPage';
import { BLOCKED_HOSTS } from '../utils/constants';

interface Pages {
  loginPage: LoginPage;
  booksPage: BooksPage;
  practiceFormPage: PracticeFormPage;
}

export const test = base.extend<Pages>({
  // Third-party ads cover form controls and make runs flaky.
  context: async ({ context }, use) => {
    await context.route(BLOCKED_HOSTS, (route) => route.abort());
    await use(context);
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  booksPage: async ({ page }, use) => {
    await use(new BooksPage(page));
  },
  practiceFormPage: async ({ page }, use) => {
    await use(new PracticeFormPage(page));
  },
});

export { expect } from '@playwright/test';
