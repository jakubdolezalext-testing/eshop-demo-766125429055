import { Buffer } from 'node:buffer';
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const baseUrl =
  'https://eshop-demo-766125429055.europe-central2.run.app';

interface CartItemData {
  position: number;
  quantity: number;
  price: number;
}

interface CartScenarioData {
  name: string;
  items: CartItemData[];
  expectedCartTotal: number;
}

const cartScenarios = JSON.parse(
  readFileSync('./tests/data/modular-cart-data.json', 'utf8'),
) as CartScenarioData[];

function formatCurrency(amount: number): string {
  return `€ ${amount.toFixed(2)}`;
}

for (const scenario of cartScenarios) {
  test(`modular cart: ${scenario.name}`, async ({ page }) => {
    const calculatedCartTotal = scenario.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );

    expect(calculatedCartTotal).toBe(scenario.expectedCartTotal);

    await page.setExtraHTTPHeaders({
      Authorization: `Basic ${Buffer.from('dolezal:jakub').toString('base64')}`,
    });
    await page.goto(baseUrl, { waitUntil: 'commit' });
    await expect(page.getByRole('heading', { name: 'Demo Shop' })).toBeVisible();

    const productLinks = page.locator('main a[href^="/product/"]');

    for (const item of scenario.items) {
      const productCard = productLinks.nth(item.position - 1).locator('..');

      await expect(productCard).toBeVisible();
      await expect(productCard.getByRole('button', { name: 'Add' })).toBeVisible();

      for (let count = 1; count < item.quantity; count += 1) {
        await productCard.getByRole('button', { name: '+' }).click();
      }

      await productCard.getByRole('button', { name: 'Add' }).click();
    }

    await page.locator('.cart-widget').click();
    await expect(page.getByRole('heading', { name: 'Your Cart' })).toBeVisible();
    await expect(
      page.getByText(formatCurrency(scenario.expectedCartTotal), {
        exact: true,
      }),
    ).toBeVisible();
  });
}
