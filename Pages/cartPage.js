const { expect } = require('@playwright/test');
import { BasePage } from './BasePage.js';
export class cartPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    //this.header= new navbar(page);
    this.fproductIncart = page.locator('#tbodyid tr:first-child td:nth-child(2)');
    this.productImg = page.locator('#tbodyid tr:first-child td:first-child img');
    this.placeOrderBtn = page.getByRole('button', { name: 'Place Order' });
    this.orderModal = page.locator('#orderModal');
    this.name =page.locator("#name");
    this.country =page.locator("#country");
    this.city=page.locator("#city");
    this.Creaditcard =page.locator("#card");
    this.month=page.locator("#month");
    this.year=page.locator("#year");
    this.purchaseBtn = page.getByRole('button', { name: 'Purchase' });

  }
     async getProductImageSrc() {

    await expect(this.productImg).toBeVisible({ timeout: 10000 });
        return await this.productImg.getAttribute('src');
    }
     async clickPlaceOrderbtn() {
    // Wait for cart items to finish rendering so Bootstrap JS is ready
    //await expect(this.fproductIncart).toBeVisible();
    await expect(this.fproductIncart).toBeVisible({ timeout: 15000 });

    // Retry clicking if the early click didn't trigger the modal
    await expect(async () => {
      await this.placeOrderBtn.click();
      await expect(this.orderModal).toBeVisible({ timeout: 2000 });
    }).toPass({ timeout: 10000 });
  }
    async fillname(name){
       //await this.name.waitFor({ state: 'visible' });
        await expect(this.name).toBeVisible();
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