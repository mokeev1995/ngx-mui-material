import { ChangeDetectionStrategy, Component } from '@angular/core';
import type { SxProps, Theme } from '@mui/material/styles';
import { MuiButton } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-button-customization-demo',
  imports: [MuiButton],
  template: `
    <mui-button variant="contained" [sx]="pill">{{ t({ en: 'Pill', ru: 'Таблетка' }) }}</mui-button>
    <mui-button variant="contained" [disableRipple]="true" [sx]="bootstrap">Bootstrap</mui-button>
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
export class ButtonCustomizationDemo {
  protected readonly t = t;
  protected readonly pill: SxProps<Theme> = {
    borderRadius: 999,
    px: 3,
    textTransform: 'none',
    background: 'linear-gradient(45deg, #fe6b8b 30%, #ff8e53 90%)',
  };
  protected readonly bootstrap: SxProps<Theme> = {
    boxShadow: 'none',
    textTransform: 'none',
    fontSize: 16,
    lineHeight: 1.5,
    backgroundColor: '#0063cc',
    border: '1px solid #0062cc',
    '&:hover': { backgroundColor: '#0069d9', boxShadow: 'none' },
  };
}
