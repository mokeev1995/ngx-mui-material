import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiProps } from 'ngx-mui-material';
import { MuiTextareaAutosize } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-textarea-autosize-min-max-rows-demo',
  imports: [MuiTextareaAutosize, MuiProps],
  template: `
    <mui-textarea-autosize
      [muiProps]="{ style: boxStyle }"
      [minRows]="3"
      [maxRows]="6"
      [placeholder]="t({ en: 'Between 3 and 6 rows', ru: 'От 3 до 6 строк' })"
    />
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextareaAutosizeMinMaxRowsDemo {
  protected readonly t = t;
  /** The component is bare: give it a box that follows the theme's text and background. */
  protected readonly boxStyle = {
    width: '100%',
    boxSizing: 'border-box',
    padding: '8px 12px',
    font: 'inherit',
    color: 'inherit',
    background: 'transparent',
    border: '1px solid rgba(128, 128, 128, 0.6)',
    borderRadius: '4px',
  };
}
