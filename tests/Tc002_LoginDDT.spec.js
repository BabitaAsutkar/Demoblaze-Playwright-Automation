const { test } = require("@playwright/test"); 
const { LoginPage } = require("../Pages/LoginPage"); 
const { HomePage } = require("../Pages/HomePage");
const {ProductDiscriPage} = require("../Pages/ProductDetailPage");
const {ProductPage} = require("../Pages/ProductPage");
const LoginData = require("../Testdata/LoginData.json"); 

test.describe("SauceDemo POM Data Driven Login", () => {
  

  for (const data of LoginData.users) {
    test(`POM logs in with ${data.username}`, async ({ page }) => {
      const home =new HomePage(page);
        const navbar = new navbarPage(page);
        await home.gotoapp();
        await navbar.clickLoginlnk();
      
        const loginPage = new LoginPage(page);
       // await loginPage.navigateToHome();
       await loginPage.login(data.username, data.password);
       const productPage=new ProductPage(page);
       // page.waitForTimeout(3000);
       await productPage.verifyWithUserName(data.username);
       
       await navbar.logout();
       
    })
  
    
}

});

