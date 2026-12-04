import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiChip } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-chip-multiline-demo',
  imports: [MuiChip],
  template: `
    <mui-chip
      [label]="
        t({
          en: 'This is a chip that has multiple lines because its label is long.',
          ru: 'Этот чип занимает несколько строк, потому что его подпись длинная.',
        })
      "
      [sx]="{
        height: 'auto',
        '& .MuiChip-label': { display: 'block', whiteSpace: 'normal', py: 0.5 },
      }"
    />
  `,
  styles: `
    :host {
      display: block;
      max-width: 200px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChipMultilineDemo {
  protected readonly t = t;
}
