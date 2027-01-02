const { test, expect } = require("@playwright/test");
const { faker } = require("@faker-js/faker");
const { randomUUID } = require("node:crypto");
const { LoginPage } = require("../Pages/LoginPage"); 
const { HomePage } = require("../Pages/HomePage");
const { ProductDetailPage } = require("../Pages/ProductDetailPage");
const { ProductPage } = require("../Pages/ProductPage");

const { cartPage } = require("../Pages/cartPage");
const { SignUp } = require("../Pages/SignUp");
const { HeaderComponent } = require("../Component/navbar");

test.describe("Demoblaze Comprehensive End-to-End E2E User Journey", () => {
  test("Should execute full flow E@E testing", async ({ page }) => {
    test.setTimeout(60_000);
    const home = new HomePage(page);
    const nav = new HeaderComponent(page);
    const loginPage = new LoginPage(page);
    const productDetail = new ProductDetailPage(page);
    const cart = new cartPage(page);
    const signup = new SignUp(page);
    const productpage = new ProductPage(page);
    const username = `${faker.internet.username()}_${randomUUID().replace(/-/g, '').slice(0, 8)}`;
    const password = faker.internet.password({ length: 10 });

    await home.gotoapp();
    await page.getByRole('link', { name: 'Sign up' }).click();
    const registrationMessage = await signup.register(username, password);
    expect(registrationMessage).toBe('Sign up successful.');
    await home.clickLogInBtn();
    const loginOutcome = await loginPage.login(username, password);
    expect(loginOutcome.type).toBe('loggedIn');
    await productpage.verifyWithUserName(username);
    await productpage.verifyProductInfo();
    const addToCartMessage = await productDetail.ClickAddCartBtn();
    expect(addToCartMessage).toBe('Product added.');
    await nav.ClickCartlnk();
    await cart. getProductImageSrc();
    await cart.clickPlaceOrderbtn();

    
    await cart.fillname(username);
    await cart.fillCountry("india");
    await cart.fillCity("Pune");
    await cart.fillCreditcard("123abc");
    await cart.fillMonth("augest");
    await cart.fillYear("2026");
   
    
    await cart.clickPurchasebtn();
    
    
   
   
    
    const confirmationModal = page.locator(".sweet-alert p.lead");
    
    
    await confirmationModal.waitFor({ state: 'visible', timeout: 5000 });

   
    await expect(confirmationModal).toContainText(`Name: ${username}`);

    await page.locator("button:has-text('OK')").click();

  });
});
