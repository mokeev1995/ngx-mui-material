import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import {
  MuiButton,
  MuiCheckbox,
  MuiList,
  MuiListItem,
  MuiListItemButton,
  MuiListItemText,
  MuiPaper,
} from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

/** Two lists with checkboxes and buttons that move the checked items: a recipe, not a component. */
@Component({
  selector: 'docs-transfer-list-basic-demo',
  imports: [
    MuiButton,
    MuiCheckbox,
    MuiList,
    MuiListItem,
    MuiListItemButton,
    MuiListItemText,
    MuiPaper,
  ],
  template: `
    <div class="row">
      <mui-paper variant="outlined" [sx]="{ width: 200, height: 230, overflow: 'auto' }">
        <mui-list [dense]="true">
          @for (item of left(); track item) {
            <mui-list-item [disablePadding]="true">
              <ng-template #secondaryAction>
                <mui-checkbox
                  [checked]="checked().includes(item)"
                  [disableRipple]="true"
                  [aria-label]="t({ en: 'Select item ' + item, ru: 'Выбрать пункт ' + item })"
                  (checkedChange)="toggle(item)"
                />
              </ng-template>
              <mui-list-item-button [dense]="true" (click)="toggle(item)">
                <mui-list-item-text [primary]="t({ en: 'Item ' + item, ru: 'Пункт ' + item })" />
              </mui-list-item-button>
            </mui-list-item>
          }
        </mui-list>
      </mui-paper>
      <div class="buttons">
        <mui-button
          variant="outlined"
          size="small"
          [disabled]="leftChecked().length === 0"
          [aria-label]="t({ en: 'Move selected right', ru: 'Перенести выбранное вправо' })"
          (click)="moveRight()"
          >&gt;</mui-button
        >
        <mui-button
          variant="outlined"
          size="small"
          [disabled]="rightChecked().length === 0"
          [aria-label]="t({ en: 'Move selected left', ru: 'Перенести выбранное влево' })"
          (click)="moveLeft()"
          >&lt;</mui-button
        >
      </div>
      <mui-paper variant="outlined" [sx]="{ width: 200, height: 230, overflow: 'auto' }">
        <mui-list [dense]="true">
          @for (item of right(); track item) {
            <mui-list-item [disablePadding]="true">
              <ng-template #secondaryAction>
                <mui-checkbox
                  [checked]="checked().includes(item)"
                  [disableRipple]="true"
                  [aria-label]="t({ en: 'Select item ' + item, ru: 'Выбрать пункт ' + item })"
                  (checkedChange)="toggle(item)"
                />
              </ng-template>
              <mui-list-item-button [dense]="true" (click)="toggle(item)">
                <mui-list-item-text [primary]="t({ en: 'Item ' + item, ru: 'Пункт ' + item })" />
              </mui-list-item-button>
            </mui-list-item>
          }
        </mui-list>
      </mui-paper>
    </div>
  `,
  styles: `
    .row {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .buttons {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransferListBasicDemo {
  protected readonly t = t;
  protected readonly left = signal([0, 1, 2, 3]);
  protected readonly right = signal([4, 5, 6, 7]);
  protected readonly checked = signal<number[]>([]);
  protected readonly leftChecked = computed(() =>
    this.left().filter((item) => this.checked().includes(item)),
  );
  protected readonly rightChecked = computed(() =>
    this.right().filter((item) => this.checked().includes(item)),
  );

  protected toggle(item: number): void {
    this.checked.update((all) =>
      all.includes(item) ? all.filter((entry) => entry !== item) : [...all, item],
    );
  }

  protected moveRight(): void {
    const moved = this.leftChecked();
    this.right.update((items) => [...items, ...moved]);
    this.left.update((items) => items.filter((item) => !moved.includes(item)));
    this.checked.update((all) => all.filter((item) => !moved.includes(item)));
  }

  protected moveLeft(): void {
    const moved = this.rightChecked();
    this.left.update((items) => [...items, ...moved]);
    this.right.update((items) => items.filter((item) => !moved.includes(item)));
    this.checked.update((all) => all.filter((item) => !moved.includes(item)));
  }
}
