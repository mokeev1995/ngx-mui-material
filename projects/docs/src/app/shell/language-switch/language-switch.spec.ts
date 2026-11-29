import { APP_BASE_HREF } from '@angular/common';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { LanguageSwitch } from './language-switch';

@Component({ template: '' })
class Page {}

describe('LanguageSwitch', () => {
  it('links to the current page of the Russian build', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'components', component: Page }]),
        { provide: APP_BASE_HREF, useValue: '/ngx-mui-material/' },
      ],
    });
    const fixture = TestBed.createComponent(LanguageSwitch);
    await TestBed.inject(Router).navigateByUrl('/components');
    await fixture.whenStable();
    const link = (fixture.nativeElement as HTMLElement).querySelector('a') as HTMLAnchorElement;
    expect(link.getAttribute('href')).toBe('/ngx-mui-material/ru/components');
    expect(link.getAttribute('hreflang')).toBe('ru');
    expect(link.textContent?.trim()).toBe('Русский');
  });
});
