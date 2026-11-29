import { ChangeDetectionStrategy, Component } from '@angular/core';
import type { SxProps, Theme } from '@mui/material/styles';
import { MuiButtonBase } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-button-complex-demo',
  imports: [MuiButtonBase],
  template: `
    @for (tile of tiles; track tile.color) {
      <mui-button-base [focusRipple]="true" [sx]="tileSx(tile.color)">
        {{ tile.title }}
      </mui-button-base>
    }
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
export class ButtonComplexDemo {
  protected readonly t = t;
  protected readonly tiles = [
    { title: t({ en: 'Breakfast', ru: 'Завтрак' }), color: '#5c6bc0' },
    { title: t({ en: 'Burgers', ru: 'Бургеры' }), color: '#ef6c00' },
    { title: t({ en: 'Camera', ru: 'Камера' }), color: '#00897b' },
  ];

  protected tileSx(color: string): SxProps<Theme> {
    return {
      width: 160,
      height: 96,
      color: '#fff',
      fontSize: 18,
      backgroundColor: color,
      borderRadius: 1,
      transition: 'opacity 150ms',
      '&:hover, &.Mui-focusVisible': { opacity: 0.85 },
    };
  }
}
