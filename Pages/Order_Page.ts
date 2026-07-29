import { Locator, Page } from '@playwright/test';

export class OrderPage {
    page: Page;
    addToCartButton: Locator;
    cartIcon: Locator;
    checkoutButton: Locator;
    firstName: Locator;
    lastName: Locator;
    zipCode: Locator;
    continueButton: Locator;
    finishButton: Locator;
    productName: Locator;
    paymentInfoLabel: Locator;
    shippingInfoLabel: Locator;
    priceTotalLabel: Locator;
    orderCompleteHeading: Locator;
    orderCompleteMessage: Locator;


    constructor(page: Page) {
        this.page = page;
        const productCard = page.locator('.inventory_item', {
            hasText: 'Sauce Labs Backpack',
        });
        this.addToCartButton = productCard.getByRole('button', { name: 'Add to cart' });
        this.cartIcon = page.locator('.shopping_cart_link');
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
        this.firstName = page.getByRole('textbox', { name: 'First Name' });
        this.lastName = page.getByRole('textbox', { name: 'Last Name' });
        this.zipCode = page.getByRole('textbox', { name: 'Zip/Postal Code' });
        this.continueButton = page.getByRole('button', { name: 'Continue' });
        this.finishButton = page.getByRole('button', { name: 'Finish' });
        this.productName = page.getByText('Sauce Labs Backpack');
        this.paymentInfoLabel = page.getByText('Payment Information');
        this.shippingInfoLabel = page.getByText('Shipping Information');
        this.priceTotalLabel = page.getByText('Price Total');
        this.orderCompleteHeading = page.getByRole('heading', { name: 'Checkout: Complete!' });
        this.orderCompleteMessage = page.getByText('Thank you for your order!');

    }

    public async selectProduct() {
        await this.addToCartButton.click();
        await this.cartIcon.click();
        await this.checkoutButton.click();
    }

    public async customerDetails(firstName: string, lastName: string, zipCode: string) {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.zipCode.fill(zipCode);
        await this.continueButton.click();
    }

    public async finishOrder() {
        await this.finishButton.click();
    }


}
