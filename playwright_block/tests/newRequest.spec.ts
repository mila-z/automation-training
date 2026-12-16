import { test, expect } from '@playwright/test';

test('complete 1 and 2 step of new request wizard with valid data', async ({page}) => {
    //login as a citizen
    await page.goto('/login');

    const loginAsCitizenButton = page.getByTestId('cs-prefill-citizen');
    const loginButton = page.getByTestId('cs-login-submit');

    await loginAsCitizenButton.click();
    await loginButton.click();
    
    // wait until loaded
    // get the header via a regular expr
    const dashboardHeader = page.getByRole('heading', {level: 1, name: '/All Service Requests/'});
    await expect(dashboardHeader).toBeVisible();

    // navigate to new request
    await page.goto('/citizen/requests/new');

    const requestTitle = page.getByLabel('Request Title');
    const description = page.getByRole('textbox', {name: 'Description'});

    await requestTitle.fill('Test');
});