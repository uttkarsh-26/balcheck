import { test, expect } from './fixtures';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkSitemapCanonicals } from '../scripts/verify-sitemap-canonical.mjs';
import { findSchema, getJsonLdScripts, gotoDom } from './utils';

const distDir = join(fileURLToPath(new URL('..', import.meta.url)), 'dist');

test.describe('editorial policy trust page (/editorial-policy/)', () => {
  test('returns HTTP 200 with index,follow, self-canonical, BreadcrumbList JSON-LD, and core policy headings', async ({
    page,
    request,
  }) => {
    const response = await request.get('/editorial-policy/');
    expect(response.status()).toBe(200);

    await gotoDom(page, '/editorial-policy/');

    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://balcheck.in/editorial-policy/',
    );

    await expect(page.locator('main h1')).toHaveText('Editorial Policy / संपादकीय नीति');

    const h2Texts = await page.locator('main h2').allTextContents();
    expect(h2Texts.some((t) => /Primary-Source Verification Policy/i.test(t))).toBe(true);
    expect(h2Texts.some((t) => /What we do NOT claim/i.test(t) && /Evidence boundaries/i.test(t))).toBe(true);
    expect(h2Texts.some((t) => /Correction & Update Workflow/i.test(t))).toBe(true);

    const mainText = await page.locator('main').innerText();
    for (const required of ['.bank.in', 'rbi.org.in', 'npci.org.in', 'OTP', 'PIN', 'CVV', 'MPIN']) {
      expect(mainText, `editorial policy must mention ${required}`).toContain(required);
    }

    await expect(page.locator('main a[href="https://www.rbi.org.in/"]')).toHaveCount(1);
    await expect(page.locator('main a[href="https://www.npci.org.in/"]')).toHaveCount(1);
    await expect(page.locator('main a[href="/contact/"]')).toHaveCount(1);
    await expect(page.locator('main a[href="/about/"]')).toHaveCount(1);

    const schemas = await getJsonLdScripts(page);
    const breadcrumb = findSchema(schemas, 'BreadcrumbList') as
      | { itemListElement?: Array<{ position: number; name: string; item: string }> }
      | undefined;
    expect(breadcrumb, 'BreadcrumbList JSON-LD must exist').toBeDefined();
    expect(breadcrumb?.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://balcheck.in/' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Editorial Policy',
        item: 'https://balcheck.in/editorial-policy/',
      },
    ]);
  });

  test('has zero mobile horizontal overflow at 360px and 390px viewports', async ({ page }) => {
    for (const width of [360, 390]) {
      await page.setViewportSize({ width, height: 844 });
      await gotoDom(page, '/editorial-policy/');
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(0);
    }
  });

  test('is linked from the shared Footer across pages and from /about/', async ({ page }) => {
    for (const path of ['/', '/about/', '/bank/sbi/', '/editorial-policy/']) {
      await gotoDom(page, path);
      const footerLink = page.locator('[data-testid="site-footer"] a[href="/editorial-policy/"]');
      await expect(footerLink, `footer editorial-policy link on ${path}`).toHaveCount(1);
      await expect(footerLink).toBeVisible();
    }

    await gotoDom(page, '/about/');
    const aboutMainLink = page.locator('main a[href="/editorial-policy/"]');
    await expect(aboutMainLink).toHaveCount(1);
    await expect(aboutMainLink).toBeVisible();
  });

  test('is included in dist/sitemap-0.xml and passes verify-sitemap-canonical', () => {
    const sitemapXml = readFileSync(join(distDir, 'sitemap-0.xml'), 'utf8');
    expect(sitemapXml).toContain('<loc>https://balcheck.in/editorial-policy/</loc>');

    const { checked, offenders } = checkSitemapCanonicals(distDir);
    expect(offenders, `sitemap canonical offenders: ${JSON.stringify(offenders)}`).toEqual([]);
    expect(checked).toBeGreaterThanOrEqual(213);
  });
});
