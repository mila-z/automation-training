import { test, expect } from '@playwright/test';
import {login} from './helpers/auth'

test('complete 1 and 2 step of new request wizard with valid data', async ({page}) => {
    //login as a citizen
    const email: string = "john@example.com";
    const password: string = "password123";
    await login(page, email, password);

    // navigate to new request
    await page.goto('/citizen/requests/new');

    // step 1
    await page.getByRole('textbox', { name: 'Title' }).fill("New Request");
    await page.getByRole('textbox', { name: 'Description' }).fill('This is a description of the new request being logged.');
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: 'Roads & Infrastructure' }).click();
    await page.getByRole('button', { name: 'Next' }).click();
    
    // step 2
    await page.getByRole('textbox', { name: 'Street Address' }).fill('Some street');
    await page.getByRole('textbox', { name: 'City' }).fill('Sofia');
    await page.getByRole('textbox', { name: 'Postal Code' }).fill('1000');
    await page.getByRole('textbox', { name: 'Location Description' }).fill('Some location');
    await page.getByRole('button', { name: 'Next' }).click();
});