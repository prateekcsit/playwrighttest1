import { test, expect } from '@playwright/test';

test('Drag and drop example', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/drag_and_drop');
  const source=page.locator('#column-a');
  const target=page.locator('#column-b');
  //perform drag and drop
  await source.dragTo(target)
  //validate text swapped
  const textA=await source.textContent();
  expect(textA).not.toBe('A');
  await page.pause();
});
