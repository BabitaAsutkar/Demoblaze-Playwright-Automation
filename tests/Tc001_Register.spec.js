import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { randomUUID } from 'node:crypto';
import { HomePage } from "../Pages/HomePage";
import {SignUp} from "../Pages/SignUp";
import { HeaderComponent } from '../Component/navbar';

test.describe("registration", () => {
    test("Successfully registration of the user", async ({ page }) => {
        const home = new HomePage(page);
        await home.gotoapp();
        await page.getByRole('link', { name: 'Sign up' }).click();

        const signUp = new SignUp(page);
          const username = `${faker.internet.username()}_${randomUUID().replace(/-/g, '').slice(0, 8)}`;
          const password = faker.internet.password({ length: 10 });

        const registrationMessage = await signUp.register(username, password);

        expect(registrationMessage).toBe('Sign up successful.');
        await expect(page.locator('#signInModal')).toBeHidden();
    });
});
 