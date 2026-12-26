import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { HomePage } from "../Pages/HomePage"; 
import {SignUp} from "../Pages/SignUp";
import { navbarPage } from '../Component/navbar';

test.describe("registration", () => {
    test("Successfully registration of the user", async ({ page }) => {
        const home = new HomePage(page);
        const navbar=new navbarPage(page);
        
        await home.gotoapp();
        await navbar.clickSignUp();
        const signUp = new SignUp(page);
          const username = faker.internet.username();
          const password = faker.internet.password({ length: 10 });

        await signUp.register(username,password);
        
        
        await page.waitForTimeout(3000); 
    });
});


 