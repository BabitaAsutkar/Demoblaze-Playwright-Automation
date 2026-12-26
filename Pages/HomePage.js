import {page, locator} from "@playwright/test";
import { BasePage } from './BasePage.js';
export class HomePage extends BasePage{
    constructor(page){
        super(page);
        this.page=page;
       //this.header=new navbar(page);
        this.signUpBtn="#signin2";

        this.LogInbtn=page.locator("#login2");
    }
    async gotoapp(){
        await this.page.goto('/');
    }
    async clickSignUpBtn(){
       await  this.page.locator(this.signUpBtn).click();
    }
    async clickLogInBtn(){
       await this.LogInbtn.click();
    }
    
}