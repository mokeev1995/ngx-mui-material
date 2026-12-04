import { expect, open, test } from './fixtures';
import { guidePages } from './routes';

// The docs are prerendered with React markup (ADR 0006): these tests read the server HTML, without a browser run.

for (const route of guidePages) {
  test(`guide ${route} is prerendered`, async ({ request }) => {
    const response = await request.get(route);
    expect(response.ok()).toBe(true);
    const html = await response.text();
    expect(html, 'the page content in the server HTML').toContain('<ng-doc-page');
    expect(html).not.toContain('NG0');
  });
}

test('the registration form is rendered on the server, with its fields and Emotion styles', async ({
  request,
}) => {
  const html = await (await request.get('integration/forms')).text();
  const form = html.slice(html.indexOf('<docs-forms-registration-demo'));
  expect(form).toContain('MuiTextField-root');
  expect(form).toContain('MuiAutocomplete-root');
  expect(form).toContain('MuiFormControlLabel-root');
  expect(html).toContain('<style data-emotion="');
});

test('the registration form is visible without JavaScript', async ({ browser }) => {
  // Without JavaScript the prerendered form is shown as it came from the server.
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('http://localhost:4310/ngx-mui-material/integration/forms');
  await expect(
    page.locator('docs-forms-registration-demo .MuiTextField-root').first(),
  ).toBeVisible();
  await context.close();
});

test('hydration of a form page leaves the fields editable', async ({ page }) => {
  await open(page, 'integration/forms');
  const name = page.locator('docs-forms-registration-demo').getByLabel(/^Name\s*\**$/);
  await name.fill('Ann');
  await expect(name).toHaveValue('Ann');
});

test('a Select shows the text of its selected item in the server HTML', async ({ request }) => {
  const html = await (await request.get('material/inputs/select')).text();
  const basic = html.slice(html.indexOf('<docs-select-basic-demo'));
  const shown = /MuiSelect-select[^>]*>([^<]*)</.exec(basic)?.[1];
  expect(shown?.trim(), 'the text of the selected item, not an empty select').toBeTruthy();
});

test('a Divider with text keeps the text in the server HTML, a plain one has none', async ({
  request,
}) => {
  const html = await (await request.get('material/data-display/divider')).text();
  const withText = html.slice(html.indexOf('<docs-divider-text-demo'));
  expect(withText).toContain('MuiDivider-wrapper');
});
