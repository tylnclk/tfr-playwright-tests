import { test, expect } from '../fixtures/pageFixtures.js';
import { restaurantUser } from '../test-data/users.js';
import { emptyFieldCases, requiredFieldMessage } from '../test-data/loginValidation.js';
import { filteredHomeQuery } from '../test-data/navigation.js';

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

for (const { name, username, password, expectedErrors } of emptyFieldCases) {
    test(`shows a required field error when ${name}`, async ({ loginPage, page }) => {
        await loginPage.goto();
        await loginPage.login(username, password);
        await expect(loginPage.errorMessage(requiredFieldMessage)).toHaveCount(expectedErrors);
        await expect(page).toHaveURL(/\/panel\/login/);
    });
}

test('redirects to the login page when the user is not logged in', async ({ homePage, loginPage, page }) => {
    await homePage.goto();
    await expect(page).toHaveURL(/\/panel\/login/);
    await expect(loginPage.signInButton).toBeVisible();
});

test('returns to the requested page after login', async ({ homePage, loginPage, page }) => {
    await homePage.goto(filteredHomeQuery);
    await expect(page).toHaveURL(/\/panel\/login\?redirect=/);
    await loginPage.login(process.env.TFR_USERNAME, process.env.TFR_PASSWORD);
    await expect(page).toHaveURL(`/panel/${filteredHomeQuery}`);
    await expect(homePage.searchInput).toBeVisible();
});
