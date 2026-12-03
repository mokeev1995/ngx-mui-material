import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiDataGrid,
  MuiGridColumnsPanelTrigger,
  MuiGridFilterPanelTrigger,
  MuiGridQuickFilter,
  MuiGridQuickFilterClear,
  MuiGridQuickFilterControl,
  MuiGridQuickFilterTrigger,
  MuiGridSlot,
  MuiGridToolbar,
} from 'ngx-mui-material/x-data-grid';
import { t } from '../../../../../i18n/i18n';
import { people, personColumns } from '../../sample';

@Component({
  selector: 'docs-data-grid-components-basic-demo',
  imports: [
    MuiDataGrid,
    MuiGridSlot,
    MuiGridToolbar,
    MuiGridColumnsPanelTrigger,
    MuiGridFilterPanelTrigger,
    MuiGridQuickFilter,
    MuiGridQuickFilterTrigger,
    MuiGridQuickFilterControl,
    MuiGridQuickFilterClear,
  ],
  template: `
    <div style="height: 320px; width: 100%">
      <mui-data-grid aria-label="Components" [rows]="rows" [columns]="columns" [hideFooter]="true">
        <ng-template muiGridSlot="toolbar">
          <mui-grid-toolbar>
            <mui-grid-columns-panel-trigger>{{
              t({ en: 'Columns', ru: 'Колонки' })
            }}</mui-grid-columns-panel-trigger>
            <mui-grid-filter-panel-trigger>{{
              t({ en: 'Filters', ru: 'Фильтры' })
            }}</mui-grid-filter-panel-trigger>
            <mui-grid-quick-filter>
              <mui-grid-quick-filter-trigger [aria-label]="t({ en: 'Search', ru: 'Поиск' })" />
              <mui-grid-quick-filter-control [placeholder]="t({ en: 'Search…', ru: 'Поиск…' })" />
              <mui-grid-quick-filter-clear [aria-label]="t({ en: 'Clear', ru: 'Сбросить' })" />
            </mui-grid-quick-filter>
          </mui-grid-toolbar>
        </ng-template>
      </mui-data-grid>
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridComponentsBasicDemo {
  protected readonly t = t;
  protected readonly rows = people;
  protected readonly columns = personColumns();
}
