import { test, expect } from '@playwright/test';
import { LoginPage } from '../../Pages/Login_Page';
import { LaunchPage } from '../../Pages/Launch_Page';
import { OrderPage } from '../../Pages/Order_Page';


const username = process.env.STANDARD_USER;
const password = process.env.STANDARD_PASSWORD;
const url = process.env.BASE_URL;

test.describe('UI Task', () => {
    test.beforeEach(async ({ page }) => {
        const launchPage = new LaunchPage(page);
        await launchPage.navigateToLaunchPage(`${url}`);
    });

    test('order product', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.validateLogin(`${username}`, `${password}`);

        const orderPage = new OrderPage(page);

        await orderPage.selectProduct();
        await orderPage.customerDetails('John', 'Doe', '12345');

        await expect(orderPage.productName).toBeVisible();
        await expect(orderPage.paymentInfoLabel).toBeVisible();
        await expect(orderPage.shippingInfoLabel).toBeVisible();
        await expect(orderPage.priceTotalLabel).toBeVisible();

        await orderPage.finishOrder();

    });
});