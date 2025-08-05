import { test, expect, Locator } from '@playwright/test';
import { LoginPage } from '../pages/login.spec';

test('login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.enterUserName('clouduser2@appvity.com');
    await loginPage.clickNextButton();
    await loginPage.enterPassWord('P@ss2022word');
    await loginPage.clickSignButton();
    await loginPage.clickYesButton();

    await expect(loginPage.Footer()).toHaveText("© 2025 Bản quyền của P2P System");

});