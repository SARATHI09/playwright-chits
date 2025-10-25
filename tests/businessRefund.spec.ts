import { CommonPage } from "../pages/common";
import { Selectors  }from "../selectors";
import { test, expect } from "@playwright/test";
test.describe('Login Test', () => {

    test('Sample Test', async ({ page }) => {
        await page.goto('/');
        const commonpage = new CommonPage(page,new Selectors);
        await commonpage.loginAs('bact','rg');
    });
});