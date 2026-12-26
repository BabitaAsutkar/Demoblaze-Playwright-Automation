const { expect } = require('@playwright/test');
import { BasePage } from './BasePage.js';
export class cartPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    //this.header= new navbar(page);
     this.fproductIncart= page.locator("//tbody/tr[1]/td[2]");
    this.productImg= page.locator(".tem img, #imgp img");
    this.placeOrderBtn=page.locator(".btn.btn-success");
    this.name =page.locator("#name");
    this.country =page.locator("#country");
    this.city=page.locator("#city");
    this.Creaditcard =page.locator("#card");
    this.month=page.locator("#month");
    this.year=page.locator("#year");
    this.purchaseBtn=page.locator("button[onclick='purchaseOrder()']");

  }
     async getProductImageSrc() {
        await this.productImg.waitFor({ state: 'visible' });
        return await this.productImg.getAttribute('src');
    }
    async clickPlaceOrderbtn(){
        await this.placeOrderBtn.click();
    }
    async fillname(name){
       //await this.name.waitFor({ state: 'visible' });
      await this.name.fill(name);
    }
    async fillCountry(country){
      await this.country.fill(country);

    }
    async fillCity(city){
      await this.city.fill(city);

    }
    async fillCreditcard(cardDetails){
      await  this.Creaditcard.fill(cardDetails)
    }
    async fillMonth(month){
      await this.month.fill(month);
    }
    async fillYear(year){
      await this.year.fill(year);
    }
    async clickPurchasebtn(){
     
     /* this.page.once('dialog', async dialog => {
      console.log(`Alert text caught: ${dialog.message()}`);
      
      await dialog.accept();
    })*/
      await this.purchaseBtn.click();
    }



  

 
  
 
};