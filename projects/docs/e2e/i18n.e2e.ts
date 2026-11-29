import { expect, open, test } from './fixtures';

test('the language switch keeps the page', async ({ page }) => {
  await open(page, 'customization/theming');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.getByRole('link', { name: 'Русский' }).click();
  await expect(page).toHaveURL(/\/ngx-mui-material\/ru\/customization\/theming$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Темы');
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/ngx-mui-material\/customization\/theming$/);
});

test('the Russian site translates the navigation and the landing page', async ({ page }) => {
  await open(page, 'ru/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Material UI и MUI X для Angular',
  );
  await open(page, 'ru/getting-started/installation');
  await expect(page.locator('ng-doc-sidebar').getByText('Начало работы')).toBeVisible();
});
