// Playwright E2E test examples for StadiumAI 2026
import { test, expect } from '@playwright/test';

test.describe('Landing Page', () => {
  test('loads and displays hero heading', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Making Every');
    await expect(page.locator('h1')).toContainText('Match Smarter');
  });

  test('has accessible navigation links', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main navigation' });
    await expect(nav).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Fan Portal' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Organizer' })).toBeVisible();
  });

  test('shows live match score badge', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText(/LIVE/)).toBeVisible();
  });

  test('navigates to Fan Dashboard', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /Fan Portal/i }).first().click();
    await expect(page).toHaveURL('/fan');
    await expect(page.locator('h1')).toContainText('Fan');
  });
});

test.describe('Fan Dashboard', () => {
  test('shows digital ticket', async ({ page }) => {
    await page.goto('/fan');
    await expect(page.getByRole('region', { name: 'Digital match ticket' })).toBeVisible();
    await expect(page.getByText('Section')).toBeVisible();
    await expect(page.getByText('214')).toBeVisible();
  });

  test('shows live match score', async ({ page }) => {
    await page.goto('/fan');
    await expect(page.getByRole('region', { name: 'Live match score' })).toBeVisible();
  });

  test('switches tabs correctly', async ({ page }) => {
    await page.goto('/fan');
    await page.getByRole('tab', { name: 'Food & Drink' }).click();
    await expect(page.getByRole('tabpanel')).toContainText("Uncle Sam");
  });

  test('AI assistant button is present', async ({ page }) => {
    await page.goto('/fan');
    const aiBtn = page.getByRole('button', { name: 'Open AI Stadium Assistant' });
    await expect(aiBtn).toBeVisible();
    await aiBtn.click();
    await expect(page.getByRole('dialog', { name: 'StadiumAI Assistant' })).toBeVisible();
  });
});

test.describe('Accessibility', () => {
  test('has skip to main content link', async ({ page }) => {
    await page.goto('/');
    const skip = page.getByRole('link', { name: 'Skip to main content' });
    await skip.focus();
    await expect(skip).toBeFocused();
  });

  test('fan dashboard has proper heading hierarchy', async ({ page }) => {
    await page.goto('/fan');
    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);
  });

  test('security dashboard alerts have ARIA role', async ({ page }) => {
    await page.goto('/security');
    const alerts = page.getByRole('alert');
    // Critical alerts should have assertive ARIA
    await expect(alerts.first()).toBeVisible();
  });

  test('all buttons are keyboard accessible', async ({ page }) => {
    await page.goto('/fan');
    await page.keyboard.press('Tab');
    // Skip link should be focused
    const focused = await page.evaluate(() => document.activeElement?.getAttribute('href'));
    expect(focused).toBe('#main-content');
  });
});

test.describe('Organizer Dashboard', () => {
  test('shows KPI stats', async ({ page }) => {
    await page.goto('/organizer');
    await expect(page.getByRole('region', { name: 'Key performance indicators' })).toBeVisible();
  });

  test('shows active alerts', async ({ page }) => {
    await page.goto('/organizer');
    await expect(page.getByRole('region', { name: 'Active alerts' })).toBeVisible();
  });
});

test.describe('Security Dashboard', () => {
  test('shows risk assessment', async ({ page }) => {
    await page.goto('/security');
    await expect(page.getByRole('region', { name: 'AI risk assessment by zone' })).toBeVisible();
  });

  test('broadcast form sends message', async ({ page }) => {
    await page.goto('/security');
    const textarea = page.getByPlaceholder('Type emergency broadcast message');
    await textarea.fill('Test emergency broadcast');
    await page.getByRole('button', { name: 'Send emergency broadcast' }).click();
    await expect(page.getByText('Broadcast Sent')).toBeVisible();
  });
});

test.describe('Lost & Found', () => {
  test('search filters items', async ({ page }) => {
    await page.goto('/lost-found');
    await page.getByRole('searchbox').fill('Samsung');
    await expect(page.getByText('Samsung')).toBeVisible();
  });

  test('report form opens and closes', async ({ page }) => {
    await page.goto('/lost-found');
    await page.getByRole('button', { name: 'Report a lost item' }).click();
    await expect(page.getByRole('dialog', { name: 'Report lost item form' })).toBeVisible();
    await page.getByRole('button', { name: 'Close form' }).click();
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });
});
