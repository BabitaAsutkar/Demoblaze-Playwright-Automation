import { BasePage } from './BasePage.js';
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
}