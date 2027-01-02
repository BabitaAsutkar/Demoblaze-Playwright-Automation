import { expect } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class SignUp extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    this.username = '#sign-username';
    this.password = '#sign-password';
    this.btnSignUp = 'button:has-text("Sign up")';
  }

  async register(username, password) {
    await this.page.locator(this.username).waitFor({ state: 'visible' });
    await this.page.locator(this.username).fill(username);
    await this.page.locator(this.password).fill(password);
    await expect(this.page.locator(this.username)).toHaveValue(username);
    await expect(this.page.locator(this.password)).toHaveValue(password);
    const dialogPromise = new Promise(resolve => {
      this.page.once('dialog', async dialog => {
        const message = dialog.message();
        await dialog.accept();
        resolve(message);
      });
    });
    await this.page.locator(this.btnSignUp).click();
    return dialogPromise;
  }
}
