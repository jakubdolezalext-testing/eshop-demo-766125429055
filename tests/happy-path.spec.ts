import { Buffer } from 'node:buffer';
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const baseUrl =
  'https://eshop-demo-766125429055.europe-central2.run.app';

interface CustomerData {
  name: string;
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  zipCode: string;
  birthDate: string;
  expectedBirthDate: string;
  email: string;
  phone: string;
}

const customerData = JSON.parse(
  readFileSync('./tests/data/happy-path-data.json', 'utf8'),
) as CustomerData[];

for (const customer of customerData) {
test(`happy path for ${customer.name}`, async ({ page }) => {
  await page.setExtraHTTPHeaders({
    Authorization: `Basic ${Buffer.from('dolezal:jakub').toString('base64')}`,
  });
  await page.goto(baseUrl, { waitUntil: 'commit' });
  await expect(page.getByRole('heading', { name: 'Demo Shop' })).toBeVisible();

  await page.getByRole('button', { name: 'Add' }).first().click();
  await expect(page.getByText('In cart: 1')).toBeVisible();

  await page.locator('.cart-widget').click();
  await expect(page.getByRole('heading', { name: 'Your Cart' })).toBeVisible();
  await expect(page.getByText('Total:', { exact: false })).toBeVisible();
  await expect(page.getByText('€ 150.00')).toBeVisible();

  await page.getByRole('button', { name: 'Checkout' }).click();
  await expect(page).toHaveURL(`${baseUrl}/checkout`);
  await expect(page.getByRole('heading', { name: 'Checkout' })).toBeVisible();
  await expect(page.getByText('$ 142.50')).toBeVisible();

  await page.getByLabel('First Name *').fill(customer.firstName);
  await page.getByLabel('Last Name *').fill(customer.lastName);
  await page.getByLabel('Street *').fill(customer.street);
  await page.getByLabel('City *').fill(customer.city);
  await page.getByLabel('ZIP Code *').fill(customer.zipCode);
  await page.getByLabel('Date of Birth').fill(customer.birthDate);
  await page.getByLabel('Email *').fill('bad');
  await page.getByLabel('Phone Number *').fill(customer.phone);

  await expect(page.getByRole('button', { name: 'Pay' })).toBeDisabled();

  await page.getByLabel('Email *').fill(customer.email);
  await expect(page.getByRole('button', { name: 'Pay' })).toBeEnabled();

  await page.getByLabel('Delivery Method').selectOption({
    label: 'Delivery to home ($15)',
  });
  await page.getByLabel('Payment Method').selectOption({ label: 'Cash' });
  await expect(page.getByText('$ 165.00')).toBeVisible();

  await page.getByLabel('Payment Method').selectOption({
    label: 'Credit Card (5% discount)',
  });
  await expect(page.getByText('$ 157.50')).toBeVisible();

  await page.getByLabel('Delivery Method').selectOption({
    label: 'Pick up at the branch (Free)',
  });
  await page.getByRole('button', { name: 'Pay' }).click();

  await expect(page.getByRole('heading', { name: 'Order Confirmed!' })).toBeVisible();
  await expect(page.getByText(`Thank you for your order, ${customer.name}!`)).toBeVisible();
  await expect(
    page.getByText(`${customer.street}, ${customer.city}, ${customer.zipCode}`),
  ).toBeVisible();
  await expect(
    page.getByText(`Date of Birth: ${customer.expectedBirthDate}`),
  ).toBeVisible();
  await expect(page.getByText(`Email: ${customer.email}`)).toBeVisible();
  await expect(page.getByText(`Phone Number: +420 ${customer.phone}`)).toBeVisible();
  await expect(page.getByText('Delivery Method: Pick up at the branch')).toBeVisible();
  await expect(page.getByText('Payment Method: Credit Card')).toBeVisible();
  await expect(page.getByText('$ 142.50')).toBeVisible();
});
}
