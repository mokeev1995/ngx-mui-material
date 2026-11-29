import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { NgDocNavbarComponent, NgDocRootComponent, NgDocSidebarComponent } from '@ng-doc/app';
import { NgDocThemeToggleComponent } from '@ng-doc/app/components/theme-toggle';
import { filter, map } from 'rxjs';
import { DOCS_LOCALE, t } from './i18n/i18n';
import { Footer } from './shell/footer/footer';
import { LanguageSwitch } from './shell/language-switch/language-switch';

/** Pages without the sidebar (landing, gallery) and without any chrome (previews). */
const FULL_WIDTH = new Set(['/', '/components']);
const BARE = /^\/preview\//;

@Component({
  selector: 'docs-root',
  imports: [
    RouterOutlet,
    RouterLink,
    NgDocRootComponent,
    NgDocNavbarComponent,
    NgDocSidebarComponent,
    NgDocThemeToggleComponent,
    LanguageSwitch,
    Footer,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly router = inject(Router);
  private readonly path = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects.split(/[?#]/)[0] ?? '/'),
    ),
    { initialValue: '/' },
  );

  protected readonly bare = computed(() => BARE.test(this.path()));
  protected readonly sidebar = computed(() => !FULL_WIDTH.has(this.path()));
  protected readonly texts = {
    components: t({ en: 'Components', ru: 'Компоненты' }),
    github: t({ en: 'Source code on GitHub', ru: 'Исходный код на GitHub' }),
  };

  constructor() {
    inject(DOCUMENT).documentElement.lang = DOCS_LOCALE;
  }
}
