import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { expect, open, test } from './fixtures';

const IMPLEMENTATIONS = [
  ['Signal Forms', 'docs-registration-signal-forms'],
  ['Reactive Forms', 'docs-registration-reactive-forms'],
  ['Template-driven', 'docs-registration-template-driven'],
] as const;

/** Opens the Forms guide and picks an implementation and a server answer in the control panel. */
async function openDemo(page: Page, implementation: string, outcome = 'success') {
  await open(page, 'integration/forms');
  const demo = page.locator('docs-forms-registration-demo');
  await demo.scrollIntoViewIfNeeded();
  await demo.getByRole('button', { name: implementation, exact: true }).click();
  await demo.getByRole('button', { name: outcome, exact: true }).click();
  return demo;
}

/** A text field by its label, which MUI extends with " *" when the field is required. */
const named = (demo: Demo, label: string) => demo.getByLabel(new RegExp(`^${label}\\s*\\**$`));

/** Types into the sections of a MUI X field (the first section gets the focus by a click). */
async function typeInField(page: Page, label: string, digits: string) {
  await page.getByRole('group', { name: label }).getByRole('spinbutton').first().click();
  await page.keyboard.type(digits);
}

/** Fills every required field the way a user would. */
type Demo = ReturnType<Page['locator']>;

async function fillRequired(page: Page, demo: Demo) {
  await named(demo, 'Name').fill('Ann');
  await demo.locator('input[type="email"]').fill('ann@example.com');
  await demo.locator('input[type="password"]').first().fill('secret123');
  await named(demo, 'Confirm password').fill('secret123');
  await demo.getByRole('combobox', { name: 'Country' }).click();
  await page.getByRole('option', { name: 'Germany' }).click();
  await demo.getByRole('combobox', { name: 'City' }).fill('Ber');
  await page.getByRole('option', { name: 'Berlin' }).click();
  await demo
    .getByRole('group', { name: 'How to contact you' })
    .getByRole('button', { name: 'Email' })
    .click();
  await demo.getByLabel('I accept the terms').check();
  await typeInField(page, 'Date of birth', '01011990');
  await typeInField(page, 'Best time to call', '1000AM');
  await typeInField(page, 'Event slot', '010120301000AM');
  await named(demo, 'Phone 1').fill('+49 123 456 789');
}

test('the registration form shows the three implementations and switches between them', async ({
  page,
}) => {
  await open(page, 'integration/forms');
  const demo = page.locator('docs-forms-registration-demo');
  await expect(demo.locator('docs-registration-signal-forms')).toBeVisible();
  for (const [name, selector] of IMPLEMENTATIONS) {
    await demo.getByRole('button', { name, exact: true }).click();
    await expect(demo.locator(selector)).toBeVisible();
  }
});

for (const [name, selector] of IMPLEMENTATIONS) {
  test.describe(name, () => {
    test('an empty submit lists the fields and focuses the first invalid one', async ({ page }) => {
      const demo = await openDemo(page, name);
      await demo.getByRole('button', { name: 'Register' }).click();
      await expect(demo.getByText('Fix these fields:')).toBeVisible();
      await expect(demo.locator(`${selector} [aria-invalid="true"]`).first()).toBeFocused();
      // The summary links focus a field.
      await demo.locator('a[data-field="email"]').click();
      await expect(demo.locator('input[type="email"]')).toBeFocused();
    });

    test('a filled form is sent and the data is shown', async ({ page }) => {
      const demo = await openDemo(page, name);
      await fillRequired(page, demo);
      await demo.getByRole('button', { name: 'Register' }).click();
      await expect(demo.getByText('Submitted data')).toBeVisible({ timeout: 10_000 });
      await expect(demo.locator('pre')).toContainText('"name": "Ann"');
      // "Register another" starts over.
      await demo.getByRole('button', { name: 'Register another' }).click();
      await expect(named(demo, 'Name')).toHaveValue('');
    });

    test('server validation errors land on the email and city fields', async ({ page }) => {
      const demo = await openDemo(page, name, 'server error');
      await fillRequired(page, demo);
      await demo.getByRole('button', { name: 'Register' }).click();
      await expect(demo.getByText('The server did not accept the registration')).toBeVisible({
        timeout: 10_000,
      });
      await expect(demo.getByText('This email is already registered').first()).toBeVisible();
    });

    test('a network error keeps the data and Retry sends again', async ({ page }) => {
      const demo = await openDemo(page, name, 'network error');
      await fillRequired(page, demo);
      await demo.getByRole('button', { name: 'Register' }).click();
      await expect(demo.getByText('The network is down. Your data is kept.')).toBeVisible({
        timeout: 10_000,
      });
      await expect(named(demo, 'Name')).toHaveValue('Ann');
      await demo.getByRole('button', { name: 'success', exact: true }).click();
      await demo.getByRole('button', { name: 'Retry' }).click();
      await expect(demo.getByText('Submitted data')).toBeVisible({ timeout: 10_000 });
    });

    test('the "show errors" switch changes when a field complains', async ({ page }) => {
      const demo = await openDemo(page, name);
      const field = named(demo, 'Name');
      await field.focus();
      await field.blur();
      await expect(demo.getByText('This field is required').first()).toBeVisible();
      await demo.getByRole('button', { name: 'dirty', exact: true }).click();
      await expect(demo.getByText('This field is required')).toHaveCount(0);
    });

    test('has no serious accessibility violations', async ({ page }) => {
      const demo = await openDemo(page, name);
      await demo.getByRole('button', { name: 'Register' }).click();
      await expect(demo.getByText('Fix these fields:')).toBeVisible();
      const { violations } = await new AxeBuilder({ page })
        .include('docs-forms-registration-demo')
        .exclude('.MuiMultiSectionDigitalClockSection-item')
        .analyze();
      const serious = violations
        .filter((v) => v.impact === 'critical' || v.impact === 'serious')
        .map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
      expect(serious).toEqual([]);
    });
  });
}

test('the custom Transfer List control follows the form', async ({ page }) => {
  await open(page, 'integration/forms');
  const demo = page.locator('docs-forms-custom-control-demo');
  await demo.scrollIntoViewIfNeeded();
  await demo.locator('[data-list="available"]').getByRole('button', { name: 'Vue' }).click();
  await expect(demo.locator('code')).toContainText('Angular,Vue');
  await demo.getByRole('button', { name: 'Toggle disabled' }).click();
  await expect(demo.locator('[data-list="available"] button').first()).toBeDisabled();
});
