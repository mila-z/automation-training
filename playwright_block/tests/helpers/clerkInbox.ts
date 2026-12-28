import { Page, expect } from '@playwright/test';

export async function getStatuses(page: Page): Promise<string[]> {
    await page.getByTestId('cs-inbox-status-filter').getByRole('combobox').click();
    const statuses: string[] = await page.getByRole('option').allTextContents();
    statuses.shift();
    await page.keyboard.press('Escape');
    return statuses;
}

export async function getPriorities(page: Page): Promise<string[]> {
    await page.getByTestId('cs-inbox-priority-filter').getByRole('combobox').click();
    const priorities: string[] = await page.getByRole('option').allTextContents();
    priorities.shift();
    await page.keyboard.press('Escape');
    return priorities;
}

export async function filterByStatus(page: Page, status: string): Promise<void> {
    await page.getByTestId('cs-inbox-status-filter').getByRole('combobox').click();
    await page.getByRole('option', {name: status}).click();

    const list = page.getByRole('list');
    const requests = list.getByRole('button');
    const emptyMessage = page.getByText('No requests found', { exact: true });
    await expect(requests.first().or(emptyMessage).first()).toBeVisible();
    const requestsCount: number = await requests.count();
    
    if (requestsCount > 0) {
        for (const request of await requests.all()) {
            await expect(request).toContainText(status, {ignoreCase: true});
        }
    }
    else{
        await expect(emptyMessage).toBeVisible();
    }
}

export async function filterByPriority(page: Page, priority: string): Promise<void> {
    await page.getByTestId('cs-inbox-priority-filter').getByRole('combobox').click();
    await page.getByRole('option', {name: priority}).click();

    const list = page.getByRole('list');
    const requests = list.getByRole('button');
    const emptyMessage = page.getByText('No requests found', { exact: true });
    await expect(requests.first().or(emptyMessage).first()).toBeVisible();
    const requestsCount: number = await requests.count();

    if (requestsCount > 0) {
        for (const request of await requests.all()) {
            await expect(request).toContainText(priority, {ignoreCase: true});
        }
    }
    else{
        await expect(emptyMessage).toBeVisible();
    }
}

export async function filterByStatusAndPriority(page: Page, status: string, priority: string): Promise<void> {
    // filter by status
    await page.getByTestId('cs-inbox-status-filter').getByRole('combobox').click();
    await page.getByRole('option', {name: status}).click();

    // filter by priority
    await page.getByTestId('cs-inbox-priority-filter').getByRole('combobox').click();
    await page.getByRole('option', {name: priority}).click();

    const list = page.getByRole('list');
    const requests = list.getByRole('button');
    const emptyMessage = page.getByText('No requests found', { exact: true });
    await expect(requests.first().or(emptyMessage).first()).toBeVisible();
    const requestsCount: number = await requests.count();

    if (requestsCount > 0) {
        for (const request of await requests.all()) {
            await expect(request).toContainText(status, {ignoreCase: true});
            await expect(request).toContainText(priority, {ignoreCase: true});
        }
    }
    else{
        await expect(emptyMessage).toBeVisible();
    }
}