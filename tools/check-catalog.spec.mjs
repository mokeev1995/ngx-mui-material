import { describe, expect, it } from 'vitest';
import { checkCatalog, roadmapRows } from './check-catalog.mjs';

const ROADMAP = `
### Этап 5 — Material — Inputs

| Экспорт | Страница | Селектор | Контрол | Статус |
| --- | --- | --- | --- | --- |
| MuiButton | \`button\` | \`mui-button\` | ➖ | ✅ done |
| MuiToggleButtonGroup | \`toggle-button\` | \`mui-toggle-button-group\` | \`value\` ⬜ | ⬜ todo |

### Этап 7 — Material — Text

| Экспорт | Страница | Селектор | Контрол | Статус |
| --- | --- | --- | --- | --- |
| MuiTextField | \`text-field\` | \`mui-text-field\` | \`value\` ⬜ | ⬜ todo |
`;

const entry = (id, overrides = {}) => ({
  id,
  title: id,
  section: 'inputs',
  stage: 5,
  status: 'planned',
  exports: [],
  mui: 'https://mui.com/material-ui/react-x/',
  ...overrides,
});

const CATALOG = [
  entry('button', { status: 'stable', exports: ['MuiButton'] }),
  entry('toggle-button', { formControl: true }),
  entry('text-field', { stage: 7, formControl: true }),
];

const DIR = 'projects/docs/src/app/pages/material/inputs/button';
const FILES = new Set([
  `${DIR}/ng-doc.page.ts`,
  `${DIR}/index.md`,
  `${DIR}/index.ru.md`,
  'projects/docs/public/previews/button-light.png',
  'projects/docs/public/previews/button-dark.png',
]);

function check(overrides = {}) {
  return checkCatalog({
    catalog: CATALOG,
    roadmap: ROADMAP,
    exists: (file) => FILES.has(file),
    publicApi: "export { MuiButton } from './button/button';",
    previewRegistry: "export const PREVIEWS = { button: () => import('x') };",
    pageDirs: [DIR],
    ...overrides,
  });
}

describe('roadmapRows', () => {
  it('reads page, stage, control and status of the component tables', () => {
    expect(roadmapRows(ROADMAP)).toEqual([
      { page: 'button', stage: 5, exportName: 'MuiButton', control: false, done: true },
      {
        page: 'toggle-button',
        stage: 5,
        exportName: 'MuiToggleButtonGroup',
        control: true,
        done: false,
      },
      { page: 'text-field', stage: 7, exportName: 'MuiTextField', control: true, done: false },
    ]);
  });
});

describe('checkCatalog', () => {
  it('passes a catalog that agrees with the repository', () => {
    expect(check()).toEqual([]);
  });

  it('reports pages missing on either side, other stages and form controls', () => {
    const problems = check({
      catalog: [CATALOG[0], entry('toggle-button', { stage: 6 }), entry('slider')],
    });
    expect(problems).toEqual([
      'ROADMAP page "text-field" is not in the catalog',
      'toggle-button: stage 6 differs from ROADMAP (5)',
      'toggle-button: formControl differs from the ROADMAP "Контрол" column',
      'slider: not in the ROADMAP component tables',
    ]);
  });

  it('requires pages, previews, a hero demo and exports of documented entries', () => {
    expect(
      check({ exists: () => false, publicApi: '', previewRegistry: '', pageDirs: [] }),
    ).toEqual([
      `button: missing ${DIR}/ng-doc.page.ts`,
      `button: missing ${DIR}/index.md`,
      `button: missing ${DIR}/index.ru.md`,
      'button: missing projects/docs/public/previews/button-light.png (npm run docs:previews)',
      'button: missing projects/docs/public/previews/button-dark.png (npm run docs:previews)',
      'button: no hero demo in preview-registry.ts',
      'button: MuiButton is not exported by the library',
    ]);
  });

  it('rejects a page for a planned entry and "stable" before ROADMAP is done', () => {
    const problems = check({
      catalog: [entry('button', { status: 'stable' }), CATALOG[1], CATALOG[2]],
      roadmap: ROADMAP.replace('✅ done', '🔄 doing'),
      exists: (file) => FILES.has(file) || file.includes('/toggle-button/'),
    });
    expect(problems).toEqual([
      'button: "stable" in the catalog but not done in ROADMAP',
      'toggle-button: has a page but is "planned" in the catalog',
    ]);
  });

  it('does not take the hero demo of another page for this one', () => {
    expect(check({ previewRegistry: "{ 'toggle-button': () => import('x') }" })).toEqual([
      'button: no hero demo in preview-registry.ts',
    ]);
  });

  it('requires both languages of every docs page', () => {
    expect(check({ pageDirs: [DIR, 'pages/guide'] })).toEqual([
      'pages/guide: missing index.md',
      'pages/guide: missing index.ru.md',
    ]);
  });

  it('requires every form control in each implementation of the Forms demo', () => {
    const catalog = CATALOG.map((item) => ({
      ...item,
      exports:
        item.id === 'toggle-button'
          ? ['MuiToggleButtonGroup']
          : item.id === 'text-field'
            ? ['MuiTextField', 'MuiInput']
            : item.exports,
    }));
    const roadmap = ROADMAP;
    const demo = (source) => ({ 'signal.ts': source, 'reactive.ts': source });
    const run = (formsDemo) => check({ catalog, roadmap, pageDirs: [DIR], formsDemo });
    expect(run(demo('MuiToggleButtonGroup MuiTextField'))).toEqual([]);
    expect(run(demo('MuiTextField'))).toEqual([
      'toggle-button: no export of it in the Forms demo signal.ts',
      'toggle-button: no export of it in the Forms demo reactive.ts',
    ]);
    // Without the demo sources the check is off.
    expect(run(undefined)).toEqual([]);
  });
});
