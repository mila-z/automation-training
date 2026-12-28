import { test, expect } from '@playwright/test';
import {login} from './helpers/auth'
import {step1, step2, step3, step4, step5, step1WithoutTitle, step1WithShortTitle, step4InvalidFormat} from './helpers/requests'

test('new request wizard happy path', async ({page}) => {
    //login as a citizen
    const email: string = "john@example.com";
    const password: string = "password123";
    await login(page, email, password);
    const dashboardHeader = page.getByRole('heading', {level: 1, name: /All Service Requests/});
    await expect(dashboardHeader).toBeVisible();

    // navigate to new request
    await page.goto('/citizen/requests/new');

    await step1(page);
    await step2(page);
    await step3(page);
    const filePath = 'tests/fixtures/happyPathFile.jpeg';
    await step4(page, filePath);
    await step5(page);
});

test('new request wizard with missing required field', async ({page}) => {
    //login as a citizen
    const email: string = "john@example.com";
    const password: string = "password123";
    await login(page, email, password);
    const dashboardHeader = page.getByRole('heading', {level: 1, name: /All Service Requests/});
    await expect(dashboardHeader).toBeVisible();

    // navigate to new request
    await page.goto('/citizen/requests/new');

    await step1WithoutTitle(page);
});

test('new request wizard with too short request title', async ({page}) => {
    //login as a citizen
    const email: string = "john@example.com";
    const password: string = "password123";
    await login(page, email, password);
    const dashboardHeader = page.getByRole('heading', {level: 1, name: /All Service Requests/});
    await expect(dashboardHeader).toBeVisible();

    // navigate to new request
    await page.goto('/citizen/requests/new');

    await step1WithShortTitle(page);
});

test('new request wizard with invalid upload format', async({page}) => {
    //login as a citizen
    const email: string = "john@example.com";
    const password: string = "password123";
    await login(page, email, password);
    const dashboardHeader = page.getByRole('heading', {level: 1, name: /All Service Requests/});
    await expect(dashboardHeader).toBeVisible();

    // navigate to new request
    await page.goto('/citizen/requests/new');

    await step1(page);
    await step2(page);
    await step3(page);
    const filePath = 'tests/fixtures/unacceptableFormat.txt';
    await step4InvalidFormat(page, filePath);
    await step5(page);
});