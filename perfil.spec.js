import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://jpetstore.aspectran.com/');
  await page.getByRole('link', { name: 'Sign In' }).click();
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByTitle('My Account').click();
  await page.getByTitle('My Account').click();
  await page.getByTitle('My Account').click();
  await page.getByRole('link', { name: 'My Account' }).click();
  await page.locator('input[name="firstName"]').click();
  await page.locator('input[name="firstName"]').fill('Juan123');
  await page.locator('input[name="email"]').click();
  await page.locator('input[name="email"]').fill('test@gmail.com');
  await page.getByRole('button', { name: 'Save Account Information' }).click();
  await expect(page.locator('.alert > p')).toContainText('Your account has been updated.');
});