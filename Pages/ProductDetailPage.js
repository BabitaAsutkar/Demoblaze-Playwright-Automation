const { expect } = require('@playwright/test');


import { BasePage } from "./BasePage";
export class ProductDetailPage extends BasePage {
  constructor(page) {
    super(page)
    this.page = page;
    
    //this.header= new navbar(page);
      this.addToCartBtn = page.getByRole('link', { name: 'Add to cart' });

      

  }

  

  async ClickAddCartBtn() {
    const dialogPromise = new Promise(resolve => {
      this.page.once('dialog', async dialog => {
        const message = dialog.message();
        await dialog.accept();
        resolve(message);
      });
    });
    await this.addToCartBtn.click();
    return dialogPromise;
  }
  
 
};
