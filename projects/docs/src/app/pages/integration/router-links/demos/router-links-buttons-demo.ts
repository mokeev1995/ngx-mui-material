import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiButton, MuiFab, MuiIconButton, MuiLink, MuiSvgIcon } from 'ngx-mui-material/material';
import { MuiRouterLink } from 'ngx-mui-material/router';
import { t } from '../../../../i18n/i18n';

@Component({
  selector: 'docs-router-links-buttons-demo',
  imports: [MuiButton, MuiFab, MuiIconButton, MuiLink, MuiSvgIcon, MuiRouterLink],
  template: `
    <div class="row">
      <mui-button variant="contained" muiRouterLink="/integration/forms">{{
        t({ en: 'Forms guide', ru: 'Гайд по формам' })
      }}</mui-button>
      <mui-button
        variant="outlined"
        [muiRouterLink]="['/integration', 'testing']"
        [replaceUrl]="true"
        >{{
          t({ en: 'Testing (replaces the entry)', ru: 'Тестирование (заменяет запись)' })
        }}</mui-button
      >
      <mui-icon-button muiRouterLink="/integration/router-links" aria-label="reload">
        <mui-svg-icon
          path="M17.65 6.35A7.96 7.96 0 0 0 12 4a8 8 0 1 0 7.73 10h-2.08A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"
        />
      </mui-icon-button>
      <mui-fab
        size="small"
        muiRouterLink="/integration/forms"
        fragment="signal-forms"
        aria-label="signal forms"
      >
        <mui-svg-icon path="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
      </mui-fab>
      <mui-link muiRouterLink="/integration/server-rendering">{{
        t({ en: 'Server rendering', ru: 'Серверный рендеринг' })
      }}</mui-link>
    </div>
  `,
  styles: `
    .row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RouterLinksButtonsDemo {
  protected readonly t = t;
}
