import { test, expect } from '../fixtures/pageFixtures.js';
import { restaurantUser } from '../test-data/users.js';

test('logs in successfully with a valid user', async ({ loginPage, homePage }) => {
    await loginPage.goto();
    await loginPage.login(process.env.TFR_USERNAME, process.env.TFR_PASSWORD);
    await expect(homePage.userName(restaurantUser.displayName)).toBeVisible();
    await expect(homePage.userRole(restaurantUser.role)).toBeVisible();
});

test('Sign In is disabled until the terms checkbox is checked', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.usernameInput.fill(process.env.TFR_USERNAME);
    await loginPage.passwordInput.fill(process.env.TFR_PASSWORD);
    await expect(loginPage.signInButton).toBeDisabled();
    await loginPage.termsCheckbox.check();
    await expect(loginPage.signInButton).toBeEnabled();
});
