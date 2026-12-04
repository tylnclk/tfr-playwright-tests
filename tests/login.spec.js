import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';

test('logs in successfully with a valid user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    await loginPage.goto();
    await loginPage.login(process.env.TFR_USERNAME, process.env.TFR_PASSWORD);
    await expect(homePage.userName).toBeVisible();
    await expect(homePage.userRole).toHaveText("Restaurant");
});
