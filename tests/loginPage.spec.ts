import { test, expect } from '@playwright/test';
import users from '../test-data/users.json'


test('DemoBlaze login', async ({ page }) => {
   await page.goto('https://demoblaze.com/')
    await page.getByRole('link', {name: 'Log in'}).click()
    page.waitForLoadState()
    await page.fill('input#loginusername', users.username)
    await page.fill('input#loginpassword', users.password)
    const loginBtn = await page.locator('button.btn.btn-primary', { hasText: 'Log in'} )
    await loginBtn.click()
    await expect(page.getByRole('link', { name: 'Welcome'})).toBeVisible();
});