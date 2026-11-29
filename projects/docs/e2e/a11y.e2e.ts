import AxeBuilder from '@axe-core/playwright';
import { expect, open, test } from './fixtures';

const PAGES = [
  './',
  'components',
  'getting-started/installation',
  'customization/theming',
  'api',
  'ru/',
];

for (const path of PAGES) {
  test(`${path} has no serious accessibility violations`, async ({ page }) => {
    await open(page, path);
    // NG-DOC's own search field and code blocks have known issues outside this project.
    const { violations } = await new AxeBuilder({ page })
      .exclude('.ng-doc-search-field')
      .exclude('ng-doc-code')
      .analyze();
    const serious = violations
      .filter((v) => v.impact === 'critical' || v.impact === 'serious')
      .map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
    expect(serious).toEqual([]);
  });
}
