import { TestBed } from '@angular/core/testing';
import { provideMui } from 'ngx-mui-material';
import { flushReact } from 'ngx-react-interop/testing';
import { GaugeAccessibilityDemo } from './gauge-accessibility-demo';

describe('GaugeAccessibilityDemo', () => {
  // The docs show a demo more than once (page, playground, gallery): the ids must not clash.
  it('labels each gauge by its own caption', async () => {
    TestBed.configureTestingModule({ providers: [provideMui()] });
    const fixtures = [
      TestBed.createComponent(GaugeAccessibilityDemo),
      TestBed.createComponent(GaugeAccessibilityDemo),
    ];
    for (const fixture of fixtures) await fixture.whenStable();
    await flushReact();
    const ids = fixtures.map((fixture) => {
      const el = fixture.nativeElement as HTMLElement;
      const id = el.querySelector('p')!.id;
      expect(el.querySelector(`[aria-labelledby="${id}"]`)).not.toBeNull();
      return id;
    });
    expect(new Set(ids).size).toBe(2);
  });
});
