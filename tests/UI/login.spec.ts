import { test, expect } from '@playwright/test';
import { LoginPage } from '../../Pages/Login_Page';
import { LaunchPage } from '../../Pages/Launch_Page';
import loginData from '../../TestData/loginData.json'; 


const invalidUsername = process.env.LOCKED_OUT_USER ?? 'locked_out_user';
const invalidPassword = process.env.LOCKED_OUT_PASSWORD ?? 'secret_sauce';
const url = process.env.BASE_URL ?? 'https://www.saucedemo.com';

test.describe('UI Task', () => {

  test.beforeEach(async ({ page }) => {
    const launchPage = new LaunchPage(page);
    await launchPage.navigateToLaunchPage(url);
  });

  for (const data of loginData) {
    test(`validates login page ${data.username}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.validateLogin(data.username, data.password);
      await expect(page).toHaveTitle('Swag Labs');
      await loginPage.logoutUser();
    });
  }

  test('invalid login shows error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.invalidateLogin(invalidUsername, invalidPassword);

    await expect(loginPage.errorMessage).toHaveText(
      'Epic sadface: Sorry, this user has been locked out.'
    );
  });

});
