import {Page, expect} from '@playwright/test'

export async function step1(page: Page) : Promise<void> {
    await page.getByRole('textbox', { name: 'Title' }).fill("New Request");
    await page.getByRole('textbox', { name: 'Description' }).fill('This is a description of the new request being logged.');
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: 'Roads & Infrastructure' }).click();
    await page.getByRole('button', { name: 'Next' }).click();
}

export async function step1WithoutTitle(page: Page) : Promise<void> {
    await page.getByRole('textbox', { name: 'Description' }).fill('This is a description of the new request being logged.');
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: 'Roads & Infrastructure' }).click();
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByTestId('cs-new-request-error-title')).toBeVisible();
    await expect(page.getByText('� 1 error(s) remaining')).toBeVisible();
}

export async function step1WithShortTitle(page: Page) : Promise<void> {
    await page.getByRole('textbox', { name: 'Title' }).fill("Womp");
    await expect(page.getByTestId('cs-new-request-error-title')).toBeVisible();
    await page.getByRole('textbox', { name: 'Description' }).fill('This is a description of the new request being logged.');
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: 'Roads & Infrastructure' }).click();
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByText('� 1 error(s) remaining')).toBeVisible();
}

export async function step2(page: Page) : Promise<void> {
    await page.getByRole('textbox', { name: 'Street Address' }).fill('Some street');
    await page.getByRole('textbox', { name: 'City' }).fill('Sofia');
    await page.getByRole('textbox', { name: 'Postal Code' }).fill('1000');
    await page.getByRole('textbox', { name: 'Location Description' }).fill('Some location');
    await page.getByRole('button', { name: 'Next' }).click();
}

export async function step3(page: Page) : Promise<void> {
    await page.getByRole('textbox', { name: 'Email' }).fill('test@test.com');
    await page.getByRole('textbox', { name: 'Phone' }).fill('+000000000000');
    await page.getByRole('button', { name: 'Next' }).click();
}

export async function step4(page: Page, filePath?: string) : Promise<void> {
    await page.pause();
    if (filePath !== undefined && filePath.length !== 0) {
        await page.getByText('??Upload FileDrag and drop').setInputFiles(filePath);
        await expect(page.getByText(`✓ ${filePath.split('/').pop()}`)).toBeVisible();
    }
    await page.getByRole('checkbox', { name: 'I agree to the terms and conditions' }).check();
    await page.getByRole('button', { name: 'Next' }).click();
}

export async function step4InvalidFormat(page: Page, filePath?: string) : Promise<void> {
    if (filePath !== undefined && filePath.length !== 0) {
        await page.getByText('??Upload FileDrag and drop').setInputFiles(filePath);
        await expect(page.getByText(`✓ ${filePath.split('/').pop()}`)).not.toBeVisible();
    }
    await page.getByRole('checkbox', { name: 'I agree to the terms and conditions' }).check();
    await page.getByRole('button', { name: 'Next' }).click();
}

export async function step5(page: Page) : Promise<void> {
    await page.getByRole('button', { name: 'Submit Request' }).click();
    const successMessage = page.getByTestId('cs-submit-success');
    await expect(successMessage).toContainText('Your service request has been submitted successfully! Redirecting...');
    await expect(successMessage).toBeVisible();
}