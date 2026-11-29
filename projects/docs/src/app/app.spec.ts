import { Location } from '@angular/common';
import { provideLocationMocks } from '@angular/common/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  it('renders a preview without the site chrome from the first render, before navigation ends', () => {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideLocationMocks()] });
    TestBed.inject(Location).go('/preview/button?x=1');
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('router-outlet')).not.toBeNull();
    expect(element.querySelector('ng-doc-root')).toBeNull();
  });
});
