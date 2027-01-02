import { expect } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    this.username = page.locator('#loginusername');
    this.password = page.locator('#loginpassword');
    this.loginBtn = page.getByRole('button', { name: 'Log in' });
    this.welcomeUser = page.locator('#nameofuser');
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);

    let handleDialog;
    const dialogPromise = new Promise(resolve => {
      handleDialog = async dialog => {
        const message = dialog.message();
        await dialog.accept();
        resolve({ type: 'dialog', message });
      };
      this.page.on('dialog', handleDialog);
    });

    await this.loginBtn.click();

    let outcome;
    try {
      outcome = await Promise.race([
        dialogPromise,
        this.welcomeUser.waitFor({ state: 'visible', timeout: 15000 })
          .then(() => ({ type: 'loggedIn' })),
      ]);
    } finally {
      this.page.off('dialog', handleDialog);
    }

    if (outcome.type === 'loggedIn') {
      await expect(this.welcomeUser).toHaveText(`Welcome ${username}`);
    }

    return outcome;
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