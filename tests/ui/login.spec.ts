import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { allure } from 'allure-playwright';



test('Login test with valid credentials', async ({ page }) => {
    allure.label('owner', 'your-name');
    allure.severity('critical');
    allure.epic('Authentication');
    allure.feature('Login feature');

    const loginPage = new LoginPage(page);

    await allure.step('Go to login page', async () => {
        await page.goto('/');
    });

    await allure.step('Fill login form', async () => {
        await loginPage.login('Admin', 'admin123');
    });


    await expect(page.locator('h6')).toContainText('Dashboard');
});
