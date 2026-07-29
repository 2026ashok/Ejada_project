import { Locator, Page, expect } from '@playwright/test';

export class LoginPage {
  page: Page;
  username: Locator;
  password: Locator;
  loginButton: Locator;
  menu: Locator;
  logout: Locator;
  errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.getByRole('textbox', { name: 'Username' });
    this.password = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.menu = page.getByText('Open Menu');
    this.logout = page.getByRole('link', { name: 'Logout' });
    this.errorMessage = page.locator('[data-test="error"]');
  }

  public async validateLogin(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  public async invalidateLogin(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();

  }

  public async logoutUser() {
    await this.menu.click();
    await this.logout.click();
  }
}
