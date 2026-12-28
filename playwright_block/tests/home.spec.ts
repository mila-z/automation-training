import { test, expect } from '@playwright/test';
import { login } from './helpers/auth'

test('home page loads', async ({ page }) => {
  const email: string = "john@example.com";
  const password: string = "password123";
  // validation is in the login function
  await login(page, email, password);
  const dashboardHeader = page.getByRole('heading', {level: 1, name: /All Service Requests/});
  await expect(dashboardHeader).toBeVisible();
});

test('filter my requests by status and check every row for that status', async ({page}) => {
  await page.pause();
  const email: string = "john@example.com";
  const password: string = "password123";
  await login(page, email, password);

  const statuses: string[] = ['Submitted', 'In Progress', 'Waiting on Citizen', 'Resolved', 'Closed'];

  for (const status of statuses) {
    // filter by status
    await page.getByTestId('cs-filter-status').getByRole('combobox').click();
    await page.getByRole('option', {name: status, exact: true}).click();

    // get all the rows
    const rows = page.getByRole('rowgroup').last().getByRole('row');
    // check that each row contains the status
    for (const row of await rows.all()) {
      await expect(row).toContainText(status);
    }
  }
});
