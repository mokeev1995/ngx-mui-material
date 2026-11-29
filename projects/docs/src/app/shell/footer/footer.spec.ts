import { TestBed } from '@angular/core/testing';
import { VERSION } from 'ngx-mui-material';
import { Footer } from './footer';

describe('Footer', () => {
  it('shows the library version and the license', async () => {
    const fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain(`v${VERSION.full}`);
    expect(text).toContain('MIT');
  });
});
