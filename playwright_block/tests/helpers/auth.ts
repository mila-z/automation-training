import { Page, expect } from '@playwright/test'

export async function login(page: Page, email: string, password: string) : Promise<void> {
    await page.goto('/login');
    
    const emailField = page.getByRole('textbox', {name: 'Email', exact: true});
    const passwordField = page.getByRole('textbox', {name: 'Password', exact: true});
    const loginButton = page.getByRole('button', {name: 'Login', exact: true});

    await emailField.fill(email);
    await passwordField.fill(password);
    await loginButton.click();

    const dashboardHeader = page.getByRole('heading', {level: 1, name: /All Service Requests/});
    await expect(dashboardHeader).toBeVisible();
}