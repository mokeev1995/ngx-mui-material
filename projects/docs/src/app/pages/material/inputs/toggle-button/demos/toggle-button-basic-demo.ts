import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import { MuiToggleButton, MuiToggleButtonGroup } from 'ngx-mui-material/material';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-toggle-button-basic-demo',
  imports: [MuiToggleButtonGroup, MuiToggleButton, ReactComponentHost],
  template: `
    <mui-toggle-button-group
      [exclusive]="true"
      [(value)]="alignment"
      [aria-label]="t({ en: 'Text alignment', ru: 'Выравнивание текста' })"
    >
      @for (item of alignments; track item.value) {
        <mui-toggle-button
          [value]="item.value"
          [aria-label]="item.label"
          [disabled]="item.disabled ?? false"
        >
          <react-component [component]="item.icon" />
        </mui-toggle-button>
      }
    </mui-toggle-button-group>
    <span>{{ t({ en: 'Value:', ru: 'Значение:' }) }} {{ alignment() ?? 'null' }}</span>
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
export class ToggleButtonBasicDemo {
  protected readonly t = t;
  protected readonly alignment = signal<string | null>('left');
  protected readonly alignments = [
    {
      value: 'left',
      icon: FormatAlignLeftIcon,
      label: t({ en: 'Left aligned', ru: 'По левому краю' }),
    },
    { value: 'center', icon: FormatAlignCenterIcon, label: t({ en: 'Centered', ru: 'По центру' }) },
    {
      value: 'right',
      icon: FormatAlignRightIcon,
      label: t({ en: 'Right aligned', ru: 'По правому краю' }),
    },
    {
      value: 'justify',
      icon: FormatAlignJustifyIcon,
      label: t({ en: 'Justified', ru: 'По ширине' }),
      disabled: true,
    },
  ];
}
