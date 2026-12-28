import { test, expect } from '@playwright/test';

test('login page shows all the fields', async ({page}) => {
    await page.goto('/login');
    const dashboardHeader = page.getByRole('heading', {level: 1, name: /All Service Requests/});
    await expect(dashboardHeader).toBeVisible();

    const heading = page.getByTestId('cs-login-title');
    const emailField = page.getByTestId('cs-login-email');
    const passwordField = page.getByTestId('cs-login-password');
    const loginButton = page.getByTestId('cs-login-submit');
    const forgotPasswordLink = page.getByTestId('cs-login-forgot-password-link');
    const registerLink = page.getByTestId('cs-login-register-link');

    await expect(heading).toBeVisible();
    await expect(emailField).toBeVisible();
    await expect(passwordField).toBeVisible();
    await expect(loginButton).toBeVisible();
    await expect(forgotPasswordLink).toBeVisible();
    await expect(registerLink).toBeVisible();

});

test('invalid login shows an error', async ({page}) => {
    await page.goto('/login');

    const emailField = page.getByTestId('cs-login-email').getByRole('textbox');
    const passwordField = page.getByTestId('cs-login-password').getByRole('textbox');
    const loginButton = page.getByTestId('cs-login-submit');
    const errorMessage = page.getByTestId('cs-login-error');

    await emailField.fill('invalid@invalid.invalid');
    await passwordField.fill('invalid');
    await loginButton.click();
    await expect(errorMessage).toBeVisible();

});