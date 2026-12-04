import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton, MuiButtonGroup, MuiMenu, MuiMenuItem } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-button-group-split-demo',
  imports: [MuiButton, MuiButtonGroup, MuiMenu, MuiMenuItem],
  template: `
    <mui-button-group
      variant="contained"
      [aria-label]="t({ en: 'Split button', ru: 'Разделённая кнопка' })"
    >
      <mui-button>{{ options[selected()] }}</mui-button>
      <mui-button
        size="small"
        aria-haspopup="menu"
        [aria-label]="t({ en: 'Choose an action', ru: 'Выбрать действие' })"
        (click)="anchor.set($any($event.target).closest('button'))"
        >▾</mui-button
      >
    </mui-button-group>
    <mui-menu [open]="anchor() !== null" [anchorEl]="anchor()" (closed)="anchor.set(null)">
      @for (option of options; track option; let i = $index) {
        <mui-menu-item [selected]="i === selected()" (click)="pick(i)">{{ option }}</mui-menu-item>
      }
    </mui-menu>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonGroupSplitDemo {
  protected readonly t = t;
  protected readonly options = [
    t({ en: 'Create a merge commit', ru: 'Создать merge-коммит' }),
    t({ en: 'Squash and merge', ru: 'Объединить в один коммит' }),
    t({ en: 'Rebase and merge', ru: 'Перебазировать и слить' }),
  ];
  protected readonly selected = signal(0);
  protected readonly anchor = signal<HTMLElement | null>(null);

  protected pick(index: number): void {
    this.selected.set(index);
    this.anchor.set(null);
  }
}
