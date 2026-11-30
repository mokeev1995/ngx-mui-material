import { APP_BASE_HREF } from '@angular/common';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { LanguageSwitch } from './language-switch';

@Component({ template: '' })
class Page {}

describe('LanguageSwitch', () => {
  it('lists every language and links each to the current page', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'components', component: Page }]),
        { provide: APP_BASE_HREF, useValue: '/ngx-mui-material/' },
      ],
    });
    const fixture = TestBed.createComponent(LanguageSwitch);
    await TestBed.inject(Router).navigateByUrl('/components');
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('a')).toBeNull();
    const button = element.querySelector('button') as HTMLButtonElement;
    expect(button.textContent).toContain('English');
    button.click();
    await fixture.whenStable();
    const links = Array.from(element.querySelectorAll('a'));
    expect(links.map((link) => link.textContent?.trim())).toEqual(['English', 'Русский']);
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/ngx-mui-material/components',
      '/ngx-mui-material/ru/components',
    ]);
    expect(links[0]!.getAttribute('aria-current')).toBe('true');
  });

  it('closes on Escape', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: APP_BASE_HREF, useValue: '/' }],
    });
    const fixture = TestBed.createComponent(LanguageSwitch);
    const element = fixture.nativeElement as HTMLElement;
    (element.querySelector('button') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(element.querySelector('ul')).not.toBeNull();
    element.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(element.querySelector('ul')).toBeNull();
  });
});
