import { config } from '@config/index';
import { test } from '@fixtures';

const EXPECTED_LOGOUT_TEXT_FOR_PARITY = 'Logout1';

test.describe(`Login — ${config.displayName} on ${config.environment}`, () => {
  test('@P0 @smoke TC-001: Validate Login', async ({ loginModule }) => {
    await test.step('Open the landing page', async () => {
      await loginModule.openLandingPage();
    });

    await test.step('Enter username and password', async () => {
      await loginModule.enterCredentials();
    });

    await test.step('Submit login', async () => {
      await loginModule.submitLogin();
    });

    await test.step('Validate user navigates to Home Page', async () => {
      // Preserves the source suite's intentionally failing assertion for report-demo parity.
      // Confirm with a human before changing this expected value to the likely UI text "Logout".
      await loginModule.verifyNavigatedToHome(EXPECTED_LOGOUT_TEXT_FOR_PARITY);
    });
  });

  test('@P1 @Regression TC-002: Validate Home', async ({ loginModule, homeModule }) => {
    await test.step('Login to reach the home page', async () => {
      await loginModule.login();
    });

    await test.step('Verify user is on Home Page', async () => {
      await homeModule.verifyHomePageDisplayed();
    });

    await test.step('Click the logout link', async () => {
      await homeModule.logout();
    });

    await test.step('Verify user is navigated back to Landing Page', async () => {
      await homeModule.verifyReturnedToLandingPage();
    });
  });
});
