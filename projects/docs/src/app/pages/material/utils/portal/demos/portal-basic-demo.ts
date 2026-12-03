import { ChangeDetectionStrategy, Component, ElementRef, signal, viewChild } from '@angular/core';
import { MuiBox, MuiButton, MuiPortal } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-portal-basic-demo',
  imports: [MuiBox, MuiButton, MuiPortal],
  template: `
    <mui-button variant="outlined" (click)="show.update((value) => !value)">
      {{
        show()
          ? t({ en: 'Unmount', ru: 'Убрать' })
          : t({ en: 'Mount the children with a portal', ru: 'Показать через портал' })
      }}
    </mui-button>
    <mui-box [sx]="{ p: 1, my: 1, border: '1px dashed grey' }">
      {{
        t({
          en: 'It looks like the container, but it is not.',
          ru: 'Похоже на контейнер, но это не он.',
        })
      }}
      @if (show()) {
        <mui-portal [container]="slot()?.nativeElement">
          <span>{{ t({ en: 'But I am here!', ru: 'А я — здесь!' }) }}</span>
        </mui-portal>
      }
    </mui-box>
    <div class="target">
      {{ t({ en: 'The portal container:', ru: 'Контейнер портала:' }) }}
      <span #target></span>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .target {
      padding: 8px;
      border: 1px solid var(--ng-doc-border-color, #8888);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortalBasicDemo {
  protected readonly t = t;
  protected readonly show = signal(false);
  protected readonly slot = viewChild<ElementRef<HTMLElement>>('target');
}
