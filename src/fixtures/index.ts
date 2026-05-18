import { test as base } from '@playwright/test';
import { HomeModule, LoginModule } from '@modules/index';
import { HomePage, LandingPage } from '@pages/index';

type TestFixtures = {
  landingPage: LandingPage;
  homePage: HomePage;
  loginModule: LoginModule;
  homeModule: HomeModule;
};

export const test = base.extend<TestFixtures>({
  landingPage: async ({ page }, use) => {
    await use(new LandingPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginModule: async ({ page, landingPage, homePage }, use) => {
    await use(new LoginModule(page, landingPage, homePage));
  },
  homeModule: async ({ page, homePage, landingPage }, use) => {
    await use(new HomeModule(page, homePage, landingPage));
  },
});

export { expect } from '@playwright/test';
