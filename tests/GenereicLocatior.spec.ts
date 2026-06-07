import { test, expect } from '@playwright/test';

test('Sign up', async ({ page }) => {

  await page.goto('login');

  await page.locator('[data-qa="signup-name"]').fill('Tareq Tonmoy');
  await page.locator('[data-qa="signup-email"]').fill('tonmoymahmud25@gmail.com');
  await page.getByRole('button', { name: 'Signup' }).click();

  await page.pause();
});