import { test, expect } from './fixtures';
import { banks } from '../src/data/banks';
import { getCanaraBalanceGuide } from '../src/data/canara-balance-guide';
import { gotoDom, getJsonLdScripts, findSchema, bankSweepChunks, BANK_SWEEP_TIMEOUT_MS } from './utils';

const cases = ['sbi', 'boi', 'axis'].map(slug => banks.find(bank => bank.slug === slug)!);

for (const bank of cases) {
  test(`${bank.slug}: mini-statement page contract`, async ({ page }) => {
    await gotoDom(page, `/mini-statement/${bank.slug}/`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href', `https://balcheck.in/mini-statement/${bank.slug}/`,
    );
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText(bank.shortName);
    await expect(page.locator('body')).toContainText(bank.customerCare);
    const expectedNumber = bank.miniStatement?.number ?? bank.customerCare;
    await expect(page.locator(`a[href="tel:${expectedNumber}"]`).first()).toBeVisible();

    const scripts = await getJsonLdScripts(page);
    if (bank.miniStatement) expect(findSchema(scripts, 'HowTo')).toBeDefined();
    else expect(findSchema(scripts, 'HowTo')).toBeUndefined();
    expect(findSchema(scripts, 'FAQPage')).toBeDefined();
    expect(findSchema(scripts, 'BreadcrumbList')).toBeDefined();
  });
}

test('BOI does not promote undocumented missedCallAlt as a dedicated mini-statement number', async ({ page }) => {
  const boi = banks.find(bank => bank.slug === 'boi')!;
  expect(boi.miniStatement).toBeUndefined();
  await gotoDom(page, '/mini-statement/boi/');
  await expect(page).toHaveTitle('BOI Mini Statement — Official Methods | BalCheck');
  await expect(page).not.toHaveTitle(new RegExp(boi.missedCallAlt!));
  await expect(page.locator('h1')).toHaveText('BOI Mini Statement');
  await expect(page.getByTestId('unverified-alt-number-note')).toContainText(boi.missedCallAlt!);
  await expect(page.locator(`a[href="tel:${boi.missedCallAlt}"]`)).toHaveCount(0);
  await expect(page.locator(`a[href="tel:${boi.customerCare}"]`).first()).toBeVisible();
  const scripts = await getJsonLdScripts(page);
  expect(findSchema(scripts, 'HowTo')).toBeUndefined();
});

test('Axis answers demand without mislabelling its balance number', async ({ page }) => {
  const axis = banks.find(bank => bank.slug === 'axis')!;
  await gotoDom(page, '/mini-statement/axis/');
  await expect(page).toHaveTitle(/^Axis Bank Mini Statement/);
  await expect(page).not.toHaveTitle(new RegExp(axis.missedCall));
  await expect(page.locator('h1')).toHaveText('Axis Bank Mini Statement');
  const answer = page.locator('.bg-white.rounded-xl').first();
  await expect(answer).toContainText('verified नहीं');
  await expect(answer).toContainText(axis.customerCare);
});

test('TMB keeps aggregator-only missedCallAlt labeled unconfirmed until an official page is read', async ({ page }) => {
  const tmb = banks.find(bank => bank.slug === 'tmb')!;
  expect(tmb.missedCallAlt).toBe('09211947474');
  expect(tmb.miniStatement).toBeUndefined();
  await gotoDom(page, '/mini-statement/tmb/');
  await expect(page.locator('h1')).toHaveText('TMB Mini Statement');
  await expect(page).toHaveTitle('TMB Mini Statement — Official Methods | BalCheck');
  await expect(page.getByTestId('unverified-alt-number-note')).toContainText('09211947474');
  await expect(page.locator('a[href="tel:09211947474"]')).toHaveCount(0);
  const scripts = await getJsonLdScripts(page);
  expect(findSchema(scripts, 'HowTo')).toBeUndefined();
});

test('KVB shows its verified dedicated mini-statement number (last 3 transactions)', async ({ page }) => {
  const kvb = banks.find(bank => bank.slug === 'kvb')!;
  expect(kvb.missedCallAlt).toBe('09266292665');
  await gotoDom(page, '/mini-statement/kvb/');
  await expect(page).toHaveTitle(/^KVB Mini Statement Number/);
  await expect(page).toHaveTitle(new RegExp(kvb.missedCallAlt!));
  await expect(page.locator('h1')).toHaveText('KVB Mini Statement Number');
  await expect(page.locator('a[href="tel:09266292665"]').first()).toBeVisible();
  // Must mention "last 3" because KVB returns 3 transactions, not 5
  await expect(page.locator('body')).toContainText('last 3 transactions');
  await expect(page.locator('body')).toContainText('09266292665');
});

test('Federal mini-statement page does not claim balance number gives mini statement', async ({ page }) => {
  const federal = banks.find(bank => bank.slug === 'federal')!;
  await gotoDom(page, '/mini-statement/federal/');
  await expect(page).toHaveTitle(/^Federal Bank Mini Statement/);
  await expect(page.locator('h1')).toHaveText('Federal Bank Mini Statement');
  // Must NOT claim the balance number is a mini-statement number
  await expect(page).not.toHaveTitle(new RegExp(federal.missedCall));
  const answer = page.locator('.bg-white.rounded-xl').first();
  await expect(answer).toContainText('verified नहीं');
  await expect(answer).toContainText(federal.customerCare);
});

test('KVB data has separate balance and mini-statement numbers', () => {
  const kvb = banks.find(bank => bank.slug === 'kvb')!;
  expect(kvb.missedCall).toBe('09266292666');
  expect(kvb.missedCallAlt).toBe('09266292665');
  expect(kvb.missedCall).not.toBe(kvb.missedCallAlt);
});

test('Net-banking pages have GSC-matched titles for SIB and Nainital', async ({ page }) => {
  await gotoDom(page, '/net-banking/sib/');
  await expect(page).toHaveTitle(/^SIB Net Banking Login/);
  await gotoDom(page, '/net-banking/nainital/');
  await expect(page).toHaveTitle(/^Nainital Bank Net Banking Login/);
});

test('IOB data has verified official numbers from iob.in', () => {
  const iob = banks.find(bank => bank.slug === 'iob')!;
  expect(iob.missedCall).toBe('9210622122');
  expect(iob.missedCallAlt).toBeUndefined();
  expect(iob.customerCare).toBe('1800-425-4445');
  // The old wrong customer care number must not be present
  expect(iob.customerCare).not.toBe('1800-425-4411');
  expect(iob.verified).toBe(true);
});


test('IOB bank page has GSC-matched title', async ({ page }) => {
  await gotoDom(page, '/bank/iob/');
  await expect(page).toHaveTitle(/^Indian Overseas Bank/);
  const iob = banks.find(bank => bank.slug === 'iob')!;
  await expect(page).toHaveTitle(new RegExp(iob.missedCall));
});

test('IOB mini-statement page does not claim balance number gives mini statement', async ({ page }) => {
  const iob = banks.find(bank => bank.slug === 'iob')!;
  await gotoDom(page, '/mini-statement/iob/');
  await expect(page).toHaveTitle(/^IOB Mini Statement/);
  await expect(page.locator('h1')).toHaveText('IOB Mini Statement');
  // Must NOT claim the balance number is a mini-statement number in the title
  await expect(page).not.toHaveTitle(new RegExp(iob.missedCall));
  const answer = page.locator('.bg-white.rounded-xl').first();
  await expect(answer).toContainText('verified नहीं');
  await expect(answer).toContainText(iob.customerCare);
  await expect(page.locator('body')).not.toContainText('8424022122');
});

const miniStatementSweep = bankSweepChunks();

// Chunking must never drop a bank: the union of every chunk is the whole
// registry, and the sweep below still asserts every bank exactly once.
test('mini-statement sweep covers every bank exactly once', () => {
  expect(miniStatementSweep.flatMap(chunk => chunk.banks)).toEqual(banks);
});

for (const { label, banks: chunkBanks } of miniStatementSweep) {
  test(
    `all mini-statement pages provide substantial bank-specific guidance [${label}]`,
    { timeout: BANK_SWEEP_TIMEOUT_MS },
    async ({ page }) => {
      for (const bank of chunkBanks) {
        await gotoDom(page, `/mini-statement/${bank.slug}/`);

        const guide = page.getByTestId('mini-statement-guide');
        await expect(guide, `${bank.slug}: missing substantive mini-statement guide`).toHaveCount(1);

        const text = (await guide.innerText()).replace(/\s+/g, ' ').trim();
        const words = text.match(/[A-Za-z0-9\u0900-\u097F]+/g) ?? [];

        expect(words.length, `${bank.slug}: mini-statement guide is thin (${words.length} words)`).toBeGreaterThanOrEqual(320);
        expect(text, `${bank.slug}: missing full bank name`).toContain(bank.name);
        expect(text, `${bank.slug}: missing Hindi bank name`).toContain(bank.nameHindi);
        expect(text, `${bank.slug}: missing customer-care fallback`).toContain(bank.customerCare);
        expect(text, `${bank.slug}: missing bank category context`).toContain(bank.category);
        expect(text, `${bank.slug}: missing official website`).toContain(bank.website);
        // Documented records cite their source and ISO review date; a record with
        // no documented evidence renders no citation at all rather than a placeholder.
        const hasEvidence = Boolean(bank.verificationSource && bank.lastVerified);
        await expect(
          guide.getByTestId('record-evidence'),
          `${bank.slug}: evidence citation`,
        ).toHaveCount(hasEvidence ? 1 : 0);
        if (hasEvidence) {
          await expect(guide.getByTestId('record-evidence-date')).toHaveAttribute('datetime', bank.lastVerified!);
        }

        const languageGuide = getCanaraBalanceGuide(bank);
        if (languageGuide) {
          for (const option of languageGuide.miniStatements) {
            await expect(guide.locator(`a[href="tel:${option.number}"]`)).toBeVisible();
            expect(text).toContain(option.language);
          }
          expect(text).toContain(`last ${languageGuide.transactionCount} transactions`);
          expect(text).not.toContain('dedicated mini-statement missed-call number verified नहीं है');
        } else if (bank.miniStatement) {
          expect(text, `${bank.slug}: missing documented mini-statement number`).toContain(bank.miniStatement.number);
          if (typeof bank.miniStatement.transactionCount === 'number' && hasEvidence) {
            expect(text).toContain(`last ${bank.miniStatement.transactionCount} transactions`);
          } else {
            expect(text, `${bank.slug}: undocumented transaction count is presented as fact`).not.toMatch(/last \d+ transactions/);
          }
        } else {
          expect(text, `${bank.slug}: unsupported mini-statement service is not disclosed`).toContain('dedicated mini-statement missed-call number verified नहीं है');
          expect(text, `${bank.slug}: balance number must not be presented as mini-statement number`).toContain(`Balance number ${bank.missedCall} को mini-statement number न मानें`);
          if (bank.missedCallAlt) {
            await expect(guide.getByTestId('unverified-alt-number-note')).toContainText(bank.missedCallAlt);
          }
        }
      }
    },
  );
}
