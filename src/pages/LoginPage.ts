import type { Locator, Page } from '@playwright/test';
import { ROUTES } from '../utils/constants';
import type { Credentials } from '../utils/types';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  protected readonly path = ROUTES.login;
  readonly userName: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.userName = page.locator('#userName');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login');
    this.errorMessage = page.locator('#name');
  }

  async login({ userName, password }: Credentials): Promise<void> {
    await this.userName.fill(userName);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
