import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { MuiButton, MuiCircularProgress } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-progress-delay-demo',
  imports: [MuiButton, MuiCircularProgress],
  template: `
    <mui-button variant="outlined" (click)="start()">
      {{ t({ en: 'Load (shows after 800 ms)', ru: 'Загрузить (индикатор через 800 мс)' }) }}
    </mui-button>
    @if (visible()) {
      <mui-circular-progress [aria-label]="t({ en: 'Loading', ru: 'Загрузка' })" />
    }
  `,
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: 16px;
      min-height: 48px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressDelayDemo {
  protected readonly t = t;
  protected readonly visible = signal(false);
  private timer: ReturnType<typeof setTimeout> | undefined;
  private done: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      clearTimeout(this.timer);
      clearTimeout(this.done);
    });
  }

  protected start(): void {
    clearTimeout(this.timer);
    clearTimeout(this.done);
    this.visible.set(false);
    this.timer = setTimeout(() => this.visible.set(true), 800);
    this.done = setTimeout(() => {
      clearTimeout(this.timer);
      this.visible.set(false);
    }, 2500);
  }
}
