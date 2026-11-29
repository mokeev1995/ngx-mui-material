import type { Page } from '@playwright/test';
import { expect, open, test } from './fixtures';

/** Opens the search palette with the navbar button and types a query. */
async function search(page: Page, button: RegExp, query: string) {
  await page.getByRole('button', { name: button }).click();
  const dialog = page.getByRole('dialog');
  await dialog.locator('input').first().fill(query);
  return dialog;
}

test('search finds a guide', async ({ page }) => {
  await open(page, 'getting-started/installation');
  const dialog = await search(page, /^Search/, 'CSP');
  await expect(dialog.getByText('Styled engine and CSP').first()).toBeVisible();
});

// NG-DOC builds the index with Orama's default (English) tokenizer, which drops Cyrillic words:
// NgDocDefaultSearchEngine has a `stemmer` option but no `language` (ROADMAP 4.14).
test.fixme('the Russian search finds Russian text', async ({ page }) => {
  await open(page, 'ru/getting-started/installation');
  const dialog = await search(page, /^Поиск/, 'шрифт');
  await expect(dialog.getByText('Установка').first()).toBeVisible();
});
