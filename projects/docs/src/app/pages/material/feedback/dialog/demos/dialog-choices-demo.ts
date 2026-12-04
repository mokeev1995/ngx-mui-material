import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  MuiButton,
  MuiDialog,
  MuiDialogContent,
  MuiDialogTitle,
  MuiList,
  MuiListItem,
  MuiListItemButton,
  MuiListItemText,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-dialog-choices-demo',
  imports: [
    MuiButton,
    MuiDialog,
    MuiDialogContent,
    MuiDialogTitle,
    MuiList,
    MuiListItem,
    MuiListItemButton,
    MuiListItemText,
  ],
  template: `
    <mui-button variant="outlined" (click)="open.set(true)">
      {{ t({ en: 'Choose a ringtone', ru: 'Выбрать рингтон' }) }}
    </mui-button>
    <mui-dialog [open]="open()" (closed)="open.set(false)">
      <mui-dialog-title>{{ t({ en: 'Phone ringtone', ru: 'Рингтон' }) }}</mui-dialog-title>
      <mui-dialog-content>
        <mui-list>
          @for (tone of tones; track tone) {
            <mui-list-item [disablePadding]="true">
              <mui-list-item-button [selected]="tone === chosen()" (click)="choose(tone)">
                <mui-list-item-text [primary]="tone" />
              </mui-list-item-button>
            </mui-list-item>
          }
        </mui-list>
      </mui-dialog-content>
    </mui-dialog>
    <p>{{ t({ en: 'Chosen', ru: 'Выбрано' }) }}: {{ chosen() }}</p>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogChoicesDemo {
  protected readonly t = t;
  protected readonly open = signal(false);
  protected readonly chosen = signal('Callisto');
  protected readonly tones = ['Callisto', 'Ganymede', 'Luna'];

  protected choose(tone: string): void {
    this.chosen.set(tone);
    this.open.set(false);
  }
}
