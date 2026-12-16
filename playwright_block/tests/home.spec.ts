import { test, expect } from '@playwright/test';

test('home page loads', async ({ page }) => {
  //login as a citizen
  await page.goto('/login');

  const loginAsCitizenButton = page.getByTestId('cs-prefill-citizen');
  const loginButton = page.getByTestId('cs-login-submit');

  await loginAsCitizenButton.click();
  await loginButton.click();
  
  //validate home page
  const heading = page.getByTestId('cs-all-requests-page').getByRole('heading', {level: 1});
  await expect(heading).toContainText('All Service Requests');
});

test('filter my requests by status and check every row for that status', async ({page}) => {
  
});
