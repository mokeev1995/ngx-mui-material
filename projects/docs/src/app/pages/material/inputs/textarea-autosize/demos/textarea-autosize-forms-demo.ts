import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MuiProps } from 'ngx-mui-material';
import { MuiTextareaAutosize } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-textarea-autosize-forms-demo',
  imports: [MuiTextareaAutosize, MuiProps, ReactiveFormsModule],
  template: `
    <mui-textarea-autosize
      [muiProps]="{ style: boxStyle }"
      [minRows]="2"
      [formControl]="note"
      [placeholder]="t({ en: 'Note (max 40 characters)', ru: 'Заметка (до 40 символов)' })"
    />
    <span
      >{{ note.value.length }} / 40
      @if (note.invalid) {
        — {{ t({ en: 'too long', ru: 'слишком длинно' }) }}
      }
    </span>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextareaAutosizeFormsDemo {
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
  protected readonly note = new FormControl('', {
    nonNullable: true,
    validators: Validators.maxLength(40),
  });
}
