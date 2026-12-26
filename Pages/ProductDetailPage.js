const { expect } = require('@playwright/test');


import { BasePage } from "./BasePage";
export class ProductDetailPage extends BasePage {
  constructor(page) {
    super(page)
    this.page = page;
    
    //this.header= new navbar(page);
      this.addToCartBtn= page.locator(".btn.btn-success.btn-lg");

      

  }

  

  async ClickAddCartBtn() {
    
 /*  this.page.once('dialog', async dialog => {
      console.log(`Alert text caught: ${dialog.message()}`);
      await dialog.accept(); 
   });*/
  await this.addToCartBtn.click();
 



      
        
   
  }
  
 
};
