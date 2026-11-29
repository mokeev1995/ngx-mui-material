import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiChip } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-chip-actions-demo',
  imports: [MuiChip],
  template: `
    <mui-chip
      [label]="t({ en: 'Clickable', ru: 'Нажимаемый' })"
      (click)="clicks.set(clicks() + 1)"
      [clickable]="true"
    />
    <mui-chip
      [label]="t({ en: 'Deletable', ru: 'Удаляемый' })"
      [deletable]="true"
      (delete)="deletes.set(deletes() + 1)"
    />
    <mui-chip
      [label]="t({ en: 'Both', ru: 'Оба' })"
      [clickable]="true"
      [deletable]="true"
      (click)="clicks.set(clicks() + 1)"
      (delete)="deletes.set(deletes() + 1)"
    />
    <span
      >{{ t({ en: 'clicks', ru: 'нажатий' }) }}: {{ clicks() }},
      {{ t({ en: 'deletes', ru: 'удалений' }) }}: {{ deletes() }}</span
    >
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
export class ChipActionsDemo {
  protected readonly t = t;
  protected readonly clicks = signal(0);
  protected readonly deletes = signal(0);
}
