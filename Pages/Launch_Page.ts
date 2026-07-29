import { Page } from '@playwright/test';

export class LaunchPage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  public async navigateToLaunchPage(url: string) {
    await this.page.goto(url);
  }
}
