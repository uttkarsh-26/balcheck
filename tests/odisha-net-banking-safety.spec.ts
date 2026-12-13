import { test, expect } from './fixtures';

test.use({ localOnlyNetwork: true });

test('Odisha retail login guidance cites verified odishabank.bank.in facts and preserves Card Services & TLS safety boundaries', async ({ page }) => {
  await page.goto('/net-banking/odisha-grameen/', { waitUntil: 'domcontentloaded' });
  const main = page.locator('main');
  const text = await main.innerText();
  await expect(page.getByTestId('verified-net-banking-guide')).toBeVisible();
  await expect(page.getByTestId('net-banking-official-sources')).toBeVisible();
  await expect(page.getByTestId('net-banking-evidence-limits')).toBeVisible();
  await expect(page.getByTestId('net-banking-support-card')).toContainText('18002022505');
  await expect(page.getByTestId('record-evidence')).toBeVisible();
  await expect(page.getByTestId('more-services')).toBeVisible();
  expect(text).toContain('ebank.ogb.bank.in/RetailBanking/');
  expect(text).toContain('Card Services portal को retail net banking login न मानें');
  expect(text).toContain('उस पेज पर user ID, password, OTP या card details न डालें');
  expect(text).toContain('0674-2353008');

  const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
  const schema = schemas.map(x => JSON.parse(x));
  const faq = schema.flatMap(x => x['@graph'] ?? []).find(x => x['@type'] === 'FAQPage');
  expect(faq.mainEntity).toHaveLength(5);
  for (const item of faq.mainEntity) {
    expect(text).toContain(item.name);
    expect(text).toContain(item.acceptedAnswer.text);
  }
  const combined = text + JSON.stringify(schema) + await page.locator('meta[name="description"]').getAttribute('content');
  expect(combined).not.toMatch(/New User Registration|Forgot Password|128-bit|Quick access|24×7/i);
  const links = await main.locator('a').evaluateAll(as => as.map(a => a.getAttribute('href')));
  expect(links).toContain('https://odishabank.bank.in/net-banking');
  expect(links).toContain('https://ebank.ogb.bank.in/RetailBanking/');
  expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toBe('https://balcheck.in/net-banking/odisha-grameen/');
  const robots = await page.locator('meta[name="robots"]').getAttribute('content').catch(() => null);
  expect(robots || '').not.toMatch(/noindex/i);
});

test('normal SBI control renders honest portal guidance, safety tips and schema without fabricated steps', async ({ page }) => {
  await page.goto('/net-banking/sbi/', { waitUntil: 'domcontentloaded' });
  await expect(page.getByTestId('net-banking-official-portal')).toBeVisible();
  await expect(page.getByTestId('net-banking-generic-guidance')).toBeVisible();
  await expect(page.getByTestId('net-banking-safety-tips')).toBeVisible();
  await expect(page.locator('main')).not.toContainText(/New User Registration|128-bit|NEFT|RTGS|IMPS|24×7/i);
  await expect(page.getByRole('link', { name: 'Login Now' })).toHaveAttribute('href', '#netbanking-content');
  const data = (await page.locator('script[type="application/ld+json"]').allTextContents()).map(x => JSON.parse(x));
  expect(data.flatMap(x => x['@graph'] ?? []).find(x => x['@type'] === 'FAQPage').mainEntity).toHaveLength(5);
  expect(data.flatMap(x => x['@graph'] ?? []).find(x => x['@type'] === 'HowTo')).toBeUndefined();
});
