import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // TODO: verify selector — migrated from Protractor by.partialLinkText('Logout').
  logoutLink = (): Locator => this.page.getByRole('link', { name: /Logout/ });

  async clickLogout(): Promise<void> {
    await this.logoutLink().click();
  }

  async getLogoutText(): Promise<string> {
    return (await this.logoutLink().textContent()) ?? '';
  }
}
