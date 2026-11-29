import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiChip } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-chip-array-demo',
  imports: [MuiChip],
  template: `
    @for (chip of chips(); track chip) {
      <mui-chip [label]="chip" [deletable]="true" (delete)="remove(chip)" />
    }
    <mui-chip
      [label]="t({ en: 'Restore', ru: 'Вернуть' })"
      variant="outlined"
      [clickable]="true"
      (click)="chips.set(initial)"
    />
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
export class ChipArrayDemo {
  protected readonly t = t;
  protected readonly initial = ['Angular', 'React', 'TypeScript', 'MUI'];
  protected readonly chips = signal(this.initial);

  protected remove(chip: string): void {
    this.chips.update((chips) => chips.filter((c) => c !== chip));
  }
}
