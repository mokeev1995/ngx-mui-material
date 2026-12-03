import { globSync } from 'node:fs';
import { CATALOG, routeOf } from '../src/app/catalog/catalog';
import { expect, open, test } from './fixtures';

/** Routes of the docs pages, from their folders (`pages/<route>/ng-doc.page.ts`). */
const guides = globSync('projects/docs/src/app/pages/**/ng-doc.page.ts', {
  cwd: new URL('../../../', import.meta.url).pathname,
}).map((file) =>
  file.replace(/^projects\/docs\/src\/app\/pages\//, '').replace(/\/ng-doc\.page\.ts$/, ''),
);

test('the landing page leads to the guides and the gallery', async ({ page }) => {
  await open(page, './');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Material UI and MUI X for Angular',
  );
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(page).toHaveURL(/getting-started\/installation$/);
});

test('the gallery shows every catalog entry with its preview', async ({ page }) => {
  await open(page, 'components');
  await expect(page.locator('.docs-gallery__card')).toHaveCount(CATALOG.length);
  for (const image of await page.locator('.docs-gallery__image').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
  }
});

for (const route of guides) {
  test(`page ${route} renders`, async ({ page }) => {
    await open(page, route);
    await expect(page.locator('ng-doc-page, ng-doc-api-list').first()).toBeVisible();
  });
}

/** Pages whose MUI component renders bare HTML: no `Mui…-root` class and no Emotion styles. */
const BARE = new Map([['textarea-autosize', '<textarea']]);

/** Pages whose component renders nothing on the server (the Data Grid root is client-only). */
const CLIENT_ONLY = new Set(['data-grid', 'data-grid-toolbar']);

/** Pages whose MUI root is a bare `nav` with an Emotion class but no rules of its own (styles live in its children). */
const UNSTYLED_ROOT = new Set(['pagination']);

for (const entry of CATALOG.filter((e) => e.status !== 'planned')) {
  test(`component page ${entry.id} has a demo and server-rendered MUI markup`, async ({
    page,
    request,
  }) => {
    const html = await (await request.get(routeOf(entry))).text();
    if (CLIENT_ONLY.has(entry.id)) {
      await open(page, routeOf(entry));
      await expect(page.locator('ng-doc-demo').first()).toBeVisible();
      return;
    }
    const bare = BARE.get(entry.id);
    if (bare) {
      expect(html, 'server HTML of a bare component').toContain(bare);
      await open(page, routeOf(entry));
      await expect(page.locator('ng-doc-demo').first()).toBeVisible();
      return;
    }
    const root = /class="([^"]*Mui[A-Z]\w+-root[^"]*)"/.exec(html);
    expect(root, 'MUI markup in the server HTML').not.toBeNull();
    // Emotion's styles of that element are in the server HTML too (no unstyled flash, PLAN 4.11).
    const emotionClass = root?.[1]?.split(' ').find((name) => /^(mui|css)-\w+$/.test(name));
    expect(emotionClass, 'an Emotion class on the MUI element').toBeDefined();
    expect(html).toContain(`<style data-emotion="`);
    // Some roots (Autocomplete) have only nested rules: `.cls .Part{`, `.cls:hover{`, `.cls.Mui-x{`.
    const styles = (html.match(/<style data-emotion="[^>]*>[^<]*/g) ?? []).join('\n');
    if (!UNSTYLED_ROOT.has(entry.id)) {
      expect(styles).toMatch(new RegExp(`\\.${emotionClass}[{ .:]`));
    }

    await open(page, routeOf(entry));
    await expect(page.locator('ng-doc-demo').first()).toBeVisible();
  });
}

test('previews render alone, without the site chrome', async ({ page }) => {
  await open(page, 'preview/planned');
  await expect(page.locator('[data-preview="planned"]')).toBeVisible();
  await expect(page.locator('ng-doc-navbar')).toHaveCount(0);
});
