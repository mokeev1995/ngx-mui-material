import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import CheckIcon from '@mui/icons-material/Check';
import { MuiToggleButton } from 'ngx-mui-material/material';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-toggle-button-standalone-demo',
  imports: [MuiToggleButton, ReactComponentHost],
  template: `
    <mui-toggle-button
      value="check"
      [aria-label]="t({ en: 'Done', ru: 'Готово' })"
      [selected]="selected()"
      (changed)="selected.set(!selected())"
    >
      <react-component [component]="CheckIcon" />
    </mui-toggle-button>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToggleButtonStandaloneDemo {
  protected readonly t = t;
  protected readonly CheckIcon = CheckIcon;
  protected readonly selected = signal(false);
}
