import test, { expect } from "./basePage";
import * as data from "../data/login.cred.json";

test.beforeEach(async ({ page }) => {
    await page.goto("https://letcode.in");
});

test("Test 1", async ({ headerPage, loginPage, commonPage, page }) => {
    await headerPage.clickLoginLink();
    expect(page.url()).toBe("https://letcode.in/signin");
    await loginPage.enterUsername(data.email);
    await loginPage.enterUserPassword(data.pass);
    await loginPage.clickLoginBtn();
    const toaster = await commonPage.toaster();
    expect(await toaster?.textContext()).toContain("Welcome");
    await headerPage.clickSignOutLink();
    
});