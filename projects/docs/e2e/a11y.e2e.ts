import AxeBuilder from '@axe-core/playwright';
import { CATALOG, routeOf } from '../src/app/catalog/catalog';
import { expect, open, test } from './fixtures';
import { guidePages } from './routes';

const PAGES = new Set([
  './',
  'components',
  'api',
  // Every guide, and the Russian build of the landing page and of two guides.
  ...guidePages,
  'ru/',
  'ru/getting-started/installation',
  'ru/integration/forms',
  // Component pages: their live demos are checked too.
  ...CATALOG.filter((entry) => entry.status !== 'planned').map(routeOf),
]);

for (const path of PAGES) {
  test(`${path} has no serious accessibility violations`, async ({ page }) => {
    await open(page, path);
    // NG-DOC's own search field, code blocks and playground inputs have known issues outside this project.
    const { violations } = await new AxeBuilder({ page })
      .exclude('.ng-doc-search-field')
      .exclude('ng-doc-code')
      .exclude('ng-doc-playground-properties')
      // MUI X labels the items of the time columns "6 hours" while they show "06" (label-content-name-mismatch).
      .exclude('.MuiMultiSectionDigitalClockSection-item')
      // The Scheduler beta (9.0.0-beta.17): the mini calendar breaks aria-allowed-attr and aria-required-children, and
      // the all-day and month cells break label-content-name-mismatch. Report upstream and re-check at stage 30.
      .exclude('.MuiEventCalendar-miniCalendar')
      .exclude('.MuiEventCalendar-dayTimeGridAllDayEventsCell')
      .exclude('.MuiEventCalendar-monthViewCell')
      // The Chat alpha (9.0.0-alpha.23): the conversation list is an input field without an accessible name
      // (aria-input-field-name). Report upstream and re-check at stage 30.
      .exclude('.MuiChatConversationList-root')
      .analyze();
    const serious = violations
      .filter((v) => v.impact === 'critical' || v.impact === 'serious')
      .map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
    expect(serious).toEqual([]);
  });
}
