import { test as setup, expect } from '@playwright/test'
import { STORAGE_STATE } from '../playwright.config'


setup('DemoBlaze login', async ({ page }) => {
   await page.goto('https://demoblaze.com/')
    await page.getByRole('link', {name: 'Log in'}).click()
    page.waitForLoadState()
    await page.fill('input#loginusername', 'Abbi')
    await page.fill('input#loginpassword', 'Abbi')
    const loginBtn = await page.locator('button.btn.btn-primary', { hasText: 'Log in'} )
    await loginBtn.click()
    await expect(page.getByRole('link', { name: 'Welcome'})).toBeVisible();
    await page.context().storageState({path:STORAGE_STATE})
});