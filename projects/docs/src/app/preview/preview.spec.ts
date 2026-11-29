import { TestBed } from '@angular/core/testing';
import { Preview } from './preview';

describe('Preview', () => {
  it('shows the placeholder for a page without a preview demo', async () => {
    const fixture = TestBed.createComponent(Preview);
    fixture.componentRef.setInput('id', 'button');
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('[data-preview="button"]')).not.toBeNull();
    expect(element.querySelector('.docs-preview__planned')).not.toBeNull();
  });
});
