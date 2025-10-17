import { test, expect } from '@playwright/test';

test('Mouse actions example', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/context_menu');
  const box=page.locator('#hot-spot');
  //right-click
  await box.click({button:'right'});
    page.once('dialog',async(dialog)=>{
    console.log('Dialogmessage:',dialog.message());
    await dialog.accept();});
  //move the mouse to element
  await page.mouse.move(200,200);
  //click the coordinates
  await page.mouse.click(250,250)
});/*
const { test, expect } = require('@playwright/test');
test('Check box Testing', async ({ page }) => {    
await page.goto('https://artoftesting.com/samplesiteforselenium');
await page.getByText('Submit').hover()
await page.pause()
})*/