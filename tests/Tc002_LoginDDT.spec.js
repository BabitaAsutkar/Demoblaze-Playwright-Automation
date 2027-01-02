const { test, expect } = require("@playwright/test");
const { faker } = require("@faker-js/faker");
const { randomUUID } = require("node:crypto");
const { LoginPage } = require("../Pages/LoginPage"); 
const { HomePage } = require("../Pages/HomePage");
const {ProductPage} = require("../Pages/ProductPage");
const LoginData = require("../TestData/loginData.json");
const { SignUp } = require("../Pages/SignUp");
import { HeaderComponent } from '../Component/navbar';
test.describe("Demoblaze login", () => {
  test("a registered user can log in", async ({ page }) => {
    const username = `${faker.internet.username()}_${randomUUID().replace(/-/g, '').slice(0, 8)}`;
    const password = faker.internet.password({ length: 10 });
    const home = new HomePage(page);
    const navbar = new HeaderComponent(page);

    await home.gotoapp();
    await page.getByRole('link', { name: 'Sign up' }).click();
    const registrationMessage = await new SignUp(page).register(username, password);
    expect(registrationMessage).toBe('Sign up successful.');
    await expect(page.locator('#signInModal')).toBeHidden();

    await page.getByRole('link', { name: 'Log in' }).click();
    const loginOutcome = await new LoginPage(page).login(username, password);
    expect(loginOutcome.type).toBe('loggedIn');
    await new ProductPage(page).verifyWithUserName(username);
    await navbar.logout();
  });
       
  for (const data of LoginData.users) {
    test(`rejects invalid credentials for ${data.username}`, async ({ page }) => {
      const home = new HomePage(page);
      await home.gotoapp();
      await page.getByRole('link', { name: 'Log in' }).click();

      const loginOutcome = await new LoginPage(page).login(data.username, data.password);
      expect(loginOutcome.type).toBe('dialog');
      expect(loginOutcome.message).toMatch(/Wrong password|User does not exist/);
      await expect(page.locator('#nameofuser')).toBeHidden();
    })
  }
});

