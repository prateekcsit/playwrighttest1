import { expect, test } from '@playwright/test';
 
  test ('Login with video recording',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/login');
    await page.fill('#username','wronguser');
    await page.fill('#password','wrongpass');
    await page.click("button[type='submit']");
    //this will fail intentionally
    await expect(page.locator('.flash.success')).toBeVisible();
  });