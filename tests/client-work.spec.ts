// tests/client-work.spec.ts
import { test, expect } from '@playwright/test';

// Navigate to epam.com -> Header -> Services -> Explore Our Client Work -> Verify 'Client Work' text
test('navigate to client work from Services menu', async ({ page }) => {
  // 1. Navigate to EPAM homepage
  await page.goto('https://www.epam.com/');

  // 2. Hover or open Services menu in header
  // The header uses a navigation link with text 'Services'
  const services = page.getByRole('link', { name: /Services/i });
  await services.hover();

  // 3. Click 'Explore Our Client Work' link
  // We try to locate by exact text; add a fallback to a partial text match
  const exploreLink = page.getByRole('link', { name: /Explore Our Client Work/i });
  await expect(exploreLink).toBeVisible({ timeout: 5000 });
  await exploreLink.click();

  // 4. Verify that 'Client Work' text is visible on the page
  const clientWorkHeading = page.getByText(/Client Work/i);
  await expect(clientWorkHeading).toBeVisible({ timeout: 10000 });
});
