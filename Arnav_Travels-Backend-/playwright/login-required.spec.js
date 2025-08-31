const { test, expect } = require('@playwright/test');

// This E2E assumes frontend running on http://localhost:3000 and backend on 3500

test('booking requires login', async ({ page }) => {
  await page.goto('http://localhost:3000');
  // attempt to navigate to a sample hotel or click book button
  // adapt selector per your app
  await page.click('text=Search');
  // click the first hotel card's Book or Reserve button
  await page.waitForSelector('.hotel-card');
  await page.click('.hotel-card:first-child button:has-text("Book")');
  // Expect auth modal or redirect to login
  const authVisible = await page.isVisible('text=Login') || await page.isVisible('[data-testid="auth-modal"]');
  expect(authVisible).toBeTruthy();
});
