const { expect } = require('@playwright/test'); 
export class HeaderComponent{
    constructor(page){
        this.page=page;
        this.LogoBtn=page.locator("//button[@aria-label='Toggle navigation']");
        this.Homelnk=page.locator("li[class='nav-item active'] a[class='nav-link']");
        this.Contactlnk=page.locator("//a[normalize-space()='Contact']");
        this.AboutUslnk=page.locator("//a[normalize-space()='About us']");
        this.Cartlnk = page.getByRole('link', { name: 'Cart', exact: true });
        this.Loginlnk=page.locator("#login2");
        this.SignUplnk=page.locator("#signin2");
        this.welcomeUserText = page.locator('#nameofuser');
        this.logoutLink = page.locator('#logout2');
    }


/*
 async clicklogobtn(){
    await this.page.locator(this.logoBtn).click();

}
    */
async ClickHomelnk(){
    await this.page.locator(this.Homelnk).click();
}
async ClickContactlnk(){
    await this.page.locator(this.Contactlnk).click();
}
async ClickAboutUslnk(){
    await this.page.locator(this.AboutUslnk).click();
}
async ClickCartlnk(){
    await this.Cartlnk.click();
}
async ClickLoginlnk(){
    await this.page.locator(this.Loginlnk).click();

}
async ClickSignUp(){
    await this.page.getByRole('link', { name: 'Sign up' }).click();
}
async verifyWithUserName(username) {
    
    await expect(this.welcomeUserText).toBeVisible({ timeout: 10000 });
    await expect(this.welcomeUserText).toHaveText(`Welcome ${username}`);
  }
   
  async logout(){
     await this.logoutLink.click();
  }
};
