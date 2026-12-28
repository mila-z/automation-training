import {test, expect} from '@playwright/test';
import {login} from './helpers/auth';
import { filterByStatus, getStatuses, getPriorities, filterByPriority, filterByStatusAndPriority } from './helpers/clerkInbox';

test('validate filtering by status', async ({page}) => {
    const email: string = 'mary.clerk@city.gov';
    const password: string = 'password123';

    await login(page, email, password);
    
    const inboxButton = page.getByTestId('cs-app-header').getByTestId('cs-nav-inbox');
    await inboxButton.click();
    const dashboardHeader = page.getByRole('heading', {level: 1, name: /Inbox/});
    await expect(dashboardHeader).toBeVisible();
    
    const statuses: string[] = await getStatuses(page);

    for (const status of statuses) {
        await filterByStatus(page, status);
    }
});

test('validate filtering by priority', async ({page}) => {
    const email: string = 'mary.clerk@city.gov';
    const password: string = 'password123';

    await login(page, email, password);
    
    const inboxButton = page.getByTestId('cs-app-header').getByTestId('cs-nav-inbox');
    await inboxButton.click();
    const dashboardHeader = page.getByRole('heading', {level: 1, name: /Inbox/});
    await expect(dashboardHeader).toBeVisible();
    
    const priorities: string[] = await getPriorities(page);

    for (const priority of priorities) {
        await filterByPriority(page, priority);
    }
});

test('validate filtering by status and priority', async ({page}) => {
    const email: string = 'mary.clerk@city.gov';
    const password: string = 'password123';

    await login(page, email, password);
    
    const inboxButton = page.getByTestId('cs-app-header').getByTestId('cs-nav-inbox');
    await inboxButton.click();
    const dashboardHeader = page.getByRole('heading', {level: 1, name: /Inbox/});
    await expect(dashboardHeader).toBeVisible();
    
    await page.pause();
    const statuses: string[] = await getStatuses(page);
    const priorities: string[] = await getPriorities(page);

    for (const status of statuses) {
        for (const priority of priorities) {
            await filterByStatusAndPriority(page, status, priority);
        }
    }
});