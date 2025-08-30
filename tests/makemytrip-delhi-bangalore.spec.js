const { test, expect } = require('@playwright/test');

test('Search for Delhi to Bangalore flights on makemytrip.com', async ({ page }) => {
  // Navigate to makemytrip.com
  await page.goto('https://www.makemytrip.com/');
  await page.waitForTimeout(3000);

  // Try to close stubborn login popup
  try {
    // Take a screenshot before attempting to close
    await page.screenshot({ path: 'before-popup-close.png' });
    
    // Try multiple approaches to close the popup
    await page.mouse.click(10, 10);
    await page.waitForTimeout(1000);
    
    // Try blurring the active element
    await page.evaluate(() => document.activeElement && document.activeElement.blur());
    await page.waitForTimeout(500);
    
    // Press Escape as a fallback
    await page.keyboard.press('Escape');
    await page.waitForTimeout(1000);
    
    // Take a screenshot after attempting to close
    await page.screenshot({ path: 'after-popup-close.png' });
  } catch (e) {}

  // Select Delhi as departure city
  await page.click('label[for="fromCity"]');
  await page.fill('input[placeholder="From"]', 'Delhi');
  await page.waitForTimeout(1000);
  await page.keyboard.press('Enter');

  // Select Bangalore as destination city
  await page.click('label[for="toCity"]');
  await page.fill('input[placeholder="To"]', 'Bangalore');
  await page.waitForTimeout(1000);
  await page.keyboard.press('Enter');

  // Select tomorrow's date for departure
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const depDay = tomorrow.getDate();
  await page.click('label[for="departure"]');
  await page.click(`//div[@aria-label and not(contains(@class, 'disabled')) and contains(@aria-label, '${depDay}')]`);

  // Click search button
  await page.click('a.primaryBtn.font24.latoBold.widgetSearchBtn');

  // Wait for search results to load
  await page.waitForSelector('div.fli-list', { timeout: 15000 });
  await expect(page.locator('div.fli-list')).toBeVisible();
});
