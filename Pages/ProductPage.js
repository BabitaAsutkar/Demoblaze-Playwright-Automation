const { expect } = require('@playwright/test'); 

import { BasePage } from "./BasePage";
export class ProductPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    //this.header= new navbar(page);
      this.SamsungProduct= page.locator("//a[normalize-space()='Samsung galaxy s6']");

    

  }

  async verifyProductInfo(){

    await this.SamsungProduct.click();
  }
 
};
