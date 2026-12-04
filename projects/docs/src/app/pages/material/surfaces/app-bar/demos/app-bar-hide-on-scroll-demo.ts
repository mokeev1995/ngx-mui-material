import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiAppBar, MuiSlide, MuiToolbar, MuiTypography } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-app-bar-hide-on-scroll-demo',
  imports: [MuiAppBar, MuiSlide, MuiToolbar, MuiTypography],
  template: `
    <div
      style="position: relative; height: 200px; overflow: auto; transform: translateZ(0)"
      (scroll)="onScroll($event)"
    >
      <mui-slide direction="down" [in]="visible()">
        <mui-app-bar position="sticky">
          <mui-toolbar>
            <mui-typography variant="h6" component="div">{{
              t({ en: 'Scroll down to hide', ru: 'Прокрутите вниз, чтобы скрыть' })
            }}</mui-typography>
          </mui-toolbar>
        </mui-app-bar>
      </mui-slide>
      <div style="height: 600px; padding: 16px">
        {{
          t({
            en: 'Scroll up to bring the bar back.',
            ru: 'Прокрутите вверх, чтобы вернуть панель.',
          })
        }}
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppBarHideOnScrollDemo {
  protected readonly t = t;
  protected readonly visible = signal(true);
  private last = 0;

  protected onScroll(event: Event): void {
    const top = (event.target as HTMLElement).scrollTop;
    if (Math.abs(top - this.last) > 4) {
      this.visible.set(top < this.last || top < 8);
      this.last = top;
    }
  }
}
