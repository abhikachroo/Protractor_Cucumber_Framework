import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';

export class LandingPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  usernameInput = (): Locator => this.page.locator('#username');

  // TODO: verify selector — migrated from Protractor by.model('Auth.user.password').
  passwordInput = (): Locator => this.page.locator('[ng-model="Auth.user.password"]');

  // TODO: verify selector — migrated from Protractor by.model('model[options.key]').
  secondaryUsernameInput = (): Locator => this.page.locator('[ng-model="model[options.key]"]');

  // TODO: verify selector — replaces brittle by.className('btn btn-danger') with role-based lookup.
  loginButton = (): Locator => this.page.getByRole('button', { name: /login/i });

  async fillUsername(username: string): Promise<void> {
    await this.usernameInput().fill(username);
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput().fill(password);
  }

  async fillSecondaryUsername(username: string): Promise<void> {
    await this.secondaryUsernameInput().fill(username);
  }

  async clickLogin(): Promise<void> {
    await this.loginButton().click();
  }
}
