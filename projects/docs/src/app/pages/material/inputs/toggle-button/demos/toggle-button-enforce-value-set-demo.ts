import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import ViewListIcon from '@mui/icons-material/ViewList';
import ViewModuleIcon from '@mui/icons-material/ViewModule';
import ViewQuiltIcon from '@mui/icons-material/ViewQuilt';
import { MuiToggleButton, MuiToggleButtonGroup } from 'ngx-mui-material/material';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-toggle-button-enforce-value-set-demo',
  imports: [MuiToggleButtonGroup, MuiToggleButton, ReactComponentHost],
  template: `
    <mui-toggle-button-group
      #group
      [exclusive]="true"
      [value]="view()"
      (valueChange)="$event === null ? group.value.set(view()) : view.set($event)"
      [aria-label]="t({ en: 'View', ru: 'Вид' })"
    >
      @for (item of views; track item.value) {
        <mui-toggle-button [value]="item.value" [aria-label]="item.label">
          <react-component [component]="item.icon" />
        </mui-toggle-button>
      }
    </mui-toggle-button-group>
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
export class ToggleButtonEnforceValueSetDemo {
  protected readonly t = t;
  protected readonly view = signal<string>('list');
  protected readonly views = [
    { value: 'list', icon: ViewListIcon, label: t({ en: 'List', ru: 'Список' }) },
    { value: 'module', icon: ViewModuleIcon, label: t({ en: 'Grid', ru: 'Сетка' }) },
    { value: 'quilt', icon: ViewQuiltIcon, label: t({ en: 'Quilt', ru: 'Мозаика' }) },
  ];
}
