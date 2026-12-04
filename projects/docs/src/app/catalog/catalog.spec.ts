import { CATALOG, SECTIONS, previewOf, routeOf, sectionOf, type CatalogEntry } from './catalog';

describe('catalog', () => {
  it('has unique page ids', () => {
    const ids = CATALOG.map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('puts every entry in a known section and every section has entries', () => {
    for (const entry of CATALOG) expect(() => sectionOf(entry)).not.toThrow();
    const empty = SECTIONS.filter((s) => !CATALOG.some((entry) => entry.section === s.id));
    expect(empty).toEqual([]);
  });

  it('builds routes from the section route and the page id', () => {
    const button = CATALOG.find((entry) => entry.id === 'button') as CatalogEntry;
    expect(routeOf(button)).toBe('material/inputs/button');
    for (const entry of CATALOG) expect(routeOf(entry)).toMatch(/^[a-z]+\/[a-z-]+\/[a-z-]+$/);
  });

  it('links every entry to a page of the MUI documentation', () => {
    for (const entry of CATALOG)
      expect(entry.mui).toMatch(/^https:\/\/mui\.com\/(material-ui|x)\/.+\/$/);
  });

  it('marks the form controls', () => {
    const controls = CATALOG.filter((entry) => entry.formControl).map((entry) => entry.id);
    expect(controls).toContain('text-field');
    expect(controls).toContain('date-components');
    expect(controls).not.toContain('button');
  });

  // Every page exists by now, so the test plays a planned entry itself.
  it('shows the planned placeholder until a page exists', () => {
    const list = CATALOG.find((entry) => entry.id === 'chat-box') as CatalogEntry;
    expect(previewOf({ ...list, status: 'planned' })).toBe('planned');
    expect(previewOf({ ...list, status: 'stable' })).toBe('chat-box');
  });
});
