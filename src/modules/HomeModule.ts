import { Page, expect } from '@playwright/test';
import { HomePage } from '@pages/HomePage';
import { LandingPage } from '@pages/LandingPage';
import { Logger } from '@utils/Logger';

export class HomeModule {
  private logger: Logger;

  constructor(
    private page: Page,
    private homePage: HomePage,
    private landingPage: LandingPage,
  ) {
    this.logger = new Logger('HomeModule');
  }

  async verifyHomePageDisplayed(): Promise<void> {
    this.logger.info('Verifying user is on the home page');
    await expect(this.homePage.logoutLink()).toBeVisible();
  }

  async logout(): Promise<void> {
    this.logger.info('Logging out from the home page');
    await this.homePage.clickLogout();
    await this.page.waitForLoadState('networkidle');
  }

  async verifyReturnedToLandingPage(): Promise<void> {
    this.logger.info('Verifying user returned to the landing page');
    await expect(this.landingPage.usernameInput()).toBeVisible();
  }
}
