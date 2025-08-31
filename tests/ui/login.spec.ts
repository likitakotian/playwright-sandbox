import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';

test('Login test with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto('/');
  await loginPage.login('Admin', 'admin123');

  await expect(page.locator('h6')).toContainText('Dashboard');
});
