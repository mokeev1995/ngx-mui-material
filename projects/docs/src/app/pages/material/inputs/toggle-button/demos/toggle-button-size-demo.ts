import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import { MuiToggleButton, MuiToggleButtonGroup } from 'ngx-mui-material/material';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-toggle-button-size-demo',
  imports: [MuiToggleButtonGroup, MuiToggleButton, ReactComponentHost],
  template: `
    @for (size of sizes; track size) {
      <mui-toggle-button-group
        [size]="size"
        [exclusive]="true"
        [(value)]="alignment"
        [aria-label]="sizeLabels[size]"
      >
        @for (item of alignments.slice(0, 3); track item.value) {
          <mui-toggle-button [value]="item.value" [aria-label]="item.label">
            <react-component [component]="item.icon" />
          </mui-toggle-button>
        }
      </mui-toggle-button-group>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToggleButtonSizeDemo {
  protected readonly t = t;
  protected readonly sizes = ['small', 'medium', 'large'] as const;
  protected readonly sizeLabels = {
    small: t({ en: 'Small alignment group', ru: 'Маленькая группа выравнивания' }),
    medium: t({ en: 'Medium alignment group', ru: 'Средняя группа выравнивания' }),
    large: t({ en: 'Large alignment group', ru: 'Большая группа выравнивания' }),
  };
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
