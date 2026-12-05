import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/HomePage.js';
import { restaurantUser } from '../test-data/users.js';

test('logs in successfully with a valid user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    await loginPage.goto();
    await loginPage.login(process.env.TFR_USERNAME, process.env.TFR_PASSWORD);
    await expect(homePage.userName(restaurantUser.displayName)).toBeVisible();
    await expect(homePage.userRole(restaurantUser.role)).toBeVisible();
});
