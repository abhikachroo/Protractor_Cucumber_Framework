import { Page, expect } from '@playwright/test';
import { config } from '@config/index';
import { HomePage } from '@pages/HomePage';
import { LandingPage } from '@pages/LandingPage';
import { Logger } from '@utils/Logger';

export class LoginModule {
  private logger: Logger;

  constructor(
    private page: Page,
    private landingPage: LandingPage,
    private homePage: HomePage,
  ) {
    this.logger = new Logger('LoginModule');
  }

  async openLandingPage(): Promise<void> {
    this.logger.info(`[${config.opco}][${config.environment}] Opening landing page`);
    await this.landingPage.navigate(config.loginPath);
    await this.landingPage.waitForPageLoad();
  }

  async enterCredentials(
    username: string = config.username,
    password: string = config.password,
  ): Promise<void> {
    this.logger.info('Entering configured demo credentials');
    await this.landingPage.fillUsername(username);
    await this.landingPage.fillPassword(password);
    await this.landingPage.fillSecondaryUsername(username);
  }

  async submitLogin(): Promise<void> {
    this.logger.info('Submitting login form');
    await this.landingPage.clickLogin();
    await this.landingPage.waitForPageLoad();
  }

  async login(
    username: string = config.username,
    password: string = config.password,
  ): Promise<void> {
    await this.openLandingPage();
    await this.enterCredentials(username, password);
    await this.submitLogin();
  }

  async verifyNavigatedToHome(expectedLogoutText: string): Promise<void> {
    this.logger.info('Verifying home page navigation by checking logout link text');
    await expect(this.homePage.logoutLink()).toHaveText(expectedLogoutText);
  }

  async currentTitle(): Promise<string> {
    return this.page.title();
  }
}
