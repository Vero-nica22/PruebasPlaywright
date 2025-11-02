import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://jpetstore.aspectran.com/');
    await page.getByRole('link', { name: 'Sign In' }).click();
    await page.getByRole('button', { name: 'Login' }).click();
    await page.locator('#SidebarContent').getByRole('link', { name: 'Fish' }).click();
    await page.getByRole('link', { name: 'FI-FW-01' }).click();
    await page.getByRole('link', { name: 'Add to Cart' }).first().click();
    await page.getByRole('link', { name: 'Proceed to Checkout' }).click();
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('button', { name: 'Confirm' }).click();
    await expect(page.locator('.alert > p')).toContainText('Thank you, your order has been submitted.');
});