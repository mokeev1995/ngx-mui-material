import { TestBed } from '@angular/core/testing';
import { provideMui } from 'ngx-mui-material';
import { flushReact } from 'ngx-react-interop/testing';
import { FormsCustomControlDemo } from './forms-custom-control-demo';

describe('FormsCustomControlDemo', () => {
  it('shows the control with the value of the form', async () => {
    TestBed.configureTestingModule({ providers: [provideMui()] });
    const fixture = TestBed.createComponent(FormsCustomControlDemo);
    await fixture.whenStable();
    await flushReact();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('docs-transfer-list')).not.toBeNull();
    expect(el.querySelector('code')?.textContent).toContain('Angular');
  });
});
