const { test } = require("@playwright/test"); 
const { LoginPage } = require("../Pages/LoginPage"); 
const { HomePage } = require("../Pages/HomePage");
const { ProductDetailPage } = require("../Pages/ProductDetailPage");
const { ProductPage } = require("../Pages/ProductPage");
const LoginData = require("../TestData/loginData.json");

const { cartPage } = require("../Pages/cartPage");
const { SignUp } = require("../Pages/SignUp");
const { HeaderComponent } = require("../Component/navbar");

test.describe("Demoblaze Comprehensive End-to-End E2E User Journey", () => {
    
  const testUser = LoginData.users[0];
  
  test("Should execute full flow E@E testing", async ({ page }) => {
    // Variable to store the first popup message safely
    let firstAlertMessage = "";
    
    // 1. This global listener catches the first alert ("Product added.")
    page.on('dialog', async dialog => {
      firstAlertMessage = dialog.message();
      console.log(`Global alert cleared: ${firstAlertMessage}`);
      await dialog.accept();
    });
 
    const home = new HomePage(page);
    const nav = new HeaderComponent(page);
    const loginPage = new LoginPage(page);
    const productDetail = new ProductDetailPage(page);
    const cart = new cartPage(page);
    const signup = new SignUp(page);
    const productpage = new ProductPage(page);

    await home.gotoapp();
    await home.clickLogInBtn();
    await loginPage.login(testUser.username, testUser.password);
    await productpage.verifyProductInfo();
    await productDetail.ClickAddCartBtn();
    await page.waitForTimeout(3000);
     await page.getByRole('link', { name: 'Cart', exact: true }).click();
    
    await cart.clickPlaceOrderbtn();

    
    await cart.fillname("babita");
    await cart.fillCountry("india");
    await cart.fillCity("Pune");
    await cart.fillCreditcard("123abc");
    await cart.fillMonth("augest");
    await cart.fillYear("2026");
   
    
    let purchaseConfirmationMessage = "";
    page.once('dialog', async dialog => {
      purchaseConfirmationMessage = dialog.message(); 
      console.log(`[Popup 2 Text]: ${purchaseConfirmationMessage}`);
      await dialog.accept();
    });

   
    await cart.clickPurchasebtn();
    
    
   
   
    
    const confirmationModal = page.locator(".sweet-alert p.lead");
    
    
    await confirmationModal.waitFor({ state: 'visible', timeout: 5000 });

   
    const purchaseConfirmationDetails = await confirmationModal.innerText();
    
    
    console.log("--- FINAL PURCHASE RECEIPT ---");
    console.log(purchaseConfirmationDetails);

   
    //await expect(page.locator(".sweet-alert h2")).toHaveText("Thank you for your purchase!");

   
    await page.locator("button:has-text('OK')").click();

  });
});
