import { test, expect } from '@playwright/test';

test('Drag and drop example using demoqa.com', async ({ page }) => {
  // 1️. Go to the drag-and-drop demo page
  await page.goto('https://demoqa.com/droppable', { waitUntil: 'networkidle' });

  // 2️. Identify the draggable and droppable elements
  const drag = page.locator('#draggable');
  const drop = page.locator('#droppable');

  // 3️. Perform drag and drop
  await drag.dragTo(drop);

  // 4️. Verify that the drop worked
  await expect(drop).toHaveText('Dropped!');
});
