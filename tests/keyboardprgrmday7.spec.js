import {test,expect} from '@playwright/test'
test('Keyboard actions',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/key_presses')
    const input=page.locator('#target');
    await input.click();
    //type taxt
    await page.keyboard.type('Playwright Rocks');
    await page.waitForTimeout(500);
    //simulate enter key
    await page.keyboard.press('Enter');
    await expect(page.locator('#result')).toHaveText("");
    //backspace example
    await page.keyboard.press('Backspace');
    //shortcuts
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Control+C');
});