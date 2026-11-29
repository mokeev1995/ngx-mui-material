import { ChangeDetectionStrategy, Component } from '@angular/core';
import AddIcon from '@mui/icons-material/Add';
import NavigationIcon from '@mui/icons-material/Navigation';
import { MuiFab } from 'ngx-mui-material/material';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-floating-action-button-size-demo',
  imports: [MuiFab, ReactComponentHost],
  template: `
    <div class="row">
      @for (size of sizes; track size) {
        <mui-fab [size]="size" color="secondary" [aria-label]="t({ en: 'Add', ru: 'Добавить' })">
          <react-component [component]="AddIcon" />
        </mui-fab>
      }
    </div>
    <div class="row">
      @for (size of sizes; track size) {
        <mui-fab variant="extended" [size]="size" color="primary">
          <react-component [component]="NavigationIcon" [props]="{ sx: { mr: 1 } }" />
          {{ t({ en: 'Extended', ru: 'Широкая' }) }}
        </mui-fab>
      }
    </div>
  `,
  styles: `
    :host {
      display: grid;
      gap: 16px;
    }
    .row {
      display: flex;
      align-items: center;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FloatingActionButtonSizeDemo {
  protected readonly t = t;
  protected readonly AddIcon = AddIcon;
  protected readonly NavigationIcon = NavigationIcon;
  protected readonly sizes = ['small', 'medium', 'large'] as const;
}
