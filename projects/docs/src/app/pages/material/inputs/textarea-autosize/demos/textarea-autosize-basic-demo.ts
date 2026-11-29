import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiProps } from 'ngx-mui-material';
import { MuiTextareaAutosize } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-textarea-autosize-basic-demo',
  imports: [MuiTextareaAutosize, MuiProps],
  template: `
    <mui-textarea-autosize
      [muiProps]="{ style: boxStyle }"
      [placeholder]="t({ en: 'Empty', ru: 'Пусто' })"
      [minRows]="3"
      [(value)]="text"
    />
  `,
  styles: `
    :host {
      display: block;
    }
    mui-textarea-autosize {
      width: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextareaAutosizeBasicDemo {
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
  protected readonly text = signal('');
}
