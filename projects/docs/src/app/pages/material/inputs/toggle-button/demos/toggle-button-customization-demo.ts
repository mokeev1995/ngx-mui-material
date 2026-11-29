import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import type { SxProps, Theme } from '@mui/material/styles';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined';
import { MuiToggleButton, MuiToggleButtonGroup } from 'ngx-mui-material/material';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-toggle-button-customization-demo',
  imports: [MuiToggleButtonGroup, MuiToggleButton, ReactComponentHost],
  template: `
    <mui-toggle-button-group
      size="small"
      [(value)]="formats"
      [sx]="groupSx"
      [aria-label]="t({ en: 'Text formatting', ru: 'Форматирование текста' })"
    >
      @for (item of formatting; track item.value) {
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
export class ToggleButtonCustomizationDemo {
  protected readonly t = t;
  protected readonly formats = signal<string[]>(['italic']);
  protected readonly groupSx: SxProps<Theme> = {
    gap: 0.5,
    p: 0.5,
    border: 1,
    borderColor: 'divider',
    '& .MuiToggleButtonGroup-grouped': { border: 0, borderRadius: 1 },
  };
  protected readonly formatting = [
    { value: 'bold', icon: FormatBoldIcon, label: t({ en: 'Bold', ru: 'Жирный' }) },
    { value: 'italic', icon: FormatItalicIcon, label: t({ en: 'Italic', ru: 'Курсив' }) },
    {
      value: 'underlined',
      icon: FormatUnderlinedIcon,
      label: t({ en: 'Underlined', ru: 'Подчёркнутый' }),
    },
  ];
}
