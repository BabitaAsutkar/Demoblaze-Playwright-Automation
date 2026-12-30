import { expect } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    this.username = page.locator('#loginusername');
    this.password = page.locator('#loginpassword');
    this.loginBtn = page.getByRole('button', { name: 'Log in' });
    this.loginModal = page.locator('#logInModal');
    this.welcomeUser = page.locator('#nameofuser');
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginBtn.click();

    // Wait for modal to close and user to be logged in
    await expect(this.loginModal).toBeHidden();
    await expect(this.welcomeUser).toBeVisible();
  }
}




/*import { BasePage } from './BasePage.js';
export class LoginPage extends BasePage {
  constructor(page){
    super(page);
    this.page=page;
   // this.header= new navbar(page);
    this.username="#loginusername";
    this.password="#loginpassword";
    this.loginbtn="button[onclick='logIn()']";
  }

async login(username,password){
   let hasFailed = false;

    
    this.page.once('dialog', async dialog => {
      console.log(`Alert text caught: ${dialog.message()}`);
      if (dialog.message().includes('Wrong password') || dialog.message().includes('User does not exist')) {
        hasFailed = true; 
      await dialog.accept();
      }
    });

    await this.page.locator(this.username).fill(username);
    await this.page.locator(this.password).fill(password);
    await this.page.locator(this.loginbtn).click();
   
      
    await this.page.waitForTimeout(700); 


}
}*/