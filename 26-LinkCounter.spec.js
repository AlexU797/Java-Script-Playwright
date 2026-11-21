import { test, expect } from '@playwright/test';
test('Link counter', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator("//input[@id='user-name']").fill("standard_user");
    await page.locator("//input[@id='password']").fill("secret_sauce");
    await page.click("//input[@id='login-button']")
    await page.click("//button[@id='react-burger-menu-btn']");
    await page.waitForTimeout(3000);
    const link = await page.locator("//a[@class='bm-item menu-item']")
    const linkCount = await link.count();
    console.log(linkCount);
    await page.click("//a[@id='dynamic_catalog_sidebar_link']");
    await page.waitForTimeout(4000);
    const subLink = await page.locator("//a[@class='menu-item submenu-item']");
    const subLinkCount = await subLink.count();
    console.log(subLinkCount);
    const total = linkCount+subLinkCount;
    console.log(total);
    await expect(total).toEqual(8);
  
})
