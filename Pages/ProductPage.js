import { expect } from '@playwright/test';
import { BasePage } from "./BasePage";

export class ProductPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    this.samsungProduct = page.getByRole('link', { name: 'Samsung galaxy s6' });
    this.welcomeUser = page.locator('#nameofuser');
  }
  async verifyProductInfo() {
    await this.samsungProduct.click();
  }
  async verifyWithUserName(username) {
    await expect(this.welcomeUser).toHaveText(`Welcome ${username}`);
  }
}
