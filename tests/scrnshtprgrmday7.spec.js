/*import { test } from '@playwright/test';
 
test('full page screenshot', async ({ page }) => {
    //writing wrong url for intentionally failing
    await page.goto('https://playwright.dev/');
    await page.screenshot({ path: 'fullpage.png', fullPage: true });
});*/
/*import { test, expect } from '@playwright/test';

test('Conditional screenshot on failure', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  await page.fill('#username', 'wronguser');
  await page.fill('#password', 'wrongpass');
  await page.click('button[type="submit"]');

  try {
    // This will FAIL intentionally
    await expect(page.locator('.flash.success')).toBeVisible({ timeout: 3000 });
  } catch (error) {
    console.error('Login failed! Taking screenshot...');
    await page.screenshot({ path: 'screenshots/failure-login.png', fullPage: true });
    throw error; // rethrow to mark test failed
  }
});*/
import { test, expect } from '@playwright/test';

test('Screenshot when warning appears', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/notification_message_rendered');

  // Trigger message to load
  await page.click('text="Click here"');
  await page.click('text="Click here"');

  // Wait for #flash to appear
  const flash = page.locator('#flash-messages');
  await flash.waitFor({ state: 'visible' });

  const message = await flash.textContent();
  console.log(message);

  if (message?.includes('unsuccesful')) {
    console.log('Warning detected, taking screenshot...');
    await page.screenshot({ path: 'screenshots/warning.png', fullPage: true });
  } else {
    console.log('All good, no screenshot needed.');
  }
});
/*import { test, expect } from '@playwright/test';

test('Screenshot on success', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');

  await expect(page.locator('.flash.success')).toBeVisible();

  // Only after success, take screenshot
  await page.screenshot({ path: 'screenshots/success-login.png', fullPage: true });
});
*/