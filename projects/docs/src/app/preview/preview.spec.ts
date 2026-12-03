import { TestBed } from '@angular/core/testing';
import { provideMui } from 'ngx-mui-material';
import { flushReact } from 'ngx-react-interop/testing';
import { Preview } from './preview';

async function render(id: string) {
  TestBed.configureTestingModule({ providers: [provideMui()] });
  const fixture = TestBed.createComponent(Preview);
  fixture.componentRef.setInput('id', id);
  await fixture.whenStable();
  for (let i = 0; i < 4; i++) await flushReact();
  return fixture.nativeElement as HTMLElement;
}

describe('Preview', () => {
  it('shows the placeholder for a page without a preview demo', async () => {
    const element = await render('simple-tree-view');
    expect(element.querySelector('[data-preview="simple-tree-view"]')).not.toBeNull();
    expect(element.querySelector('.docs-preview__planned')).not.toBeNull();
  });

  it('renders the hero demo of a page that has one', async () => {
    const element = await render('button');
    expect(element.querySelector('[data-preview="button"] .MuiButton-root')).not.toBeNull();
    expect(element.querySelector('.docs-preview__planned')).toBeNull();
  });
});
