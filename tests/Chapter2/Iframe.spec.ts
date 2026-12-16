import { test, expect } from '@playwright/test';

test('handling Iframes', async ({ page }) => {
  await page.goto('https://jqueryui.com/droppable/');

  const iFrame = page.frameLocator('[class="demo-frame"]')
  
  const dragEle = iFrame.locator('[id="draggable"]')
  const dropEle = iFrame.locator('[id="droppable"]')

  await dragEle.dragTo(dropEle)


});

