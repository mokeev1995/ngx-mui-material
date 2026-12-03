import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiDataGrid } from 'ngx-mui-material/x-data-grid';
import type { GridColDef, GridRowSelectionModel, GridSortModel } from '@mui/x-data-grid';
import { t } from '../../../../../i18n/i18n';

const rows = [
  { id: 1, name: 'Ada Lovelace', role: 'Mathematician', age: 36 },
  { id: 2, name: 'Grace Hopper', role: 'Admiral', age: 85 },
  { id: 3, name: 'Alan Turing', role: 'Cryptanalyst', age: 41 },
  { id: 4, name: 'Margaret Hamilton', role: 'Engineer', age: 88 },
  { id: 5, name: 'Linus Torvalds', role: 'Maintainer', age: 55 },
  { id: 6, name: 'Barbara Jones', role: 'Professor', age: 86 },
  { id: 7, name: 'Dennis Thomas', role: 'Designer', age: 70 },
];

@Component({
  selector: 'docs-data-grid-models-demo',
  imports: [MuiDataGrid],
  template: `
    <div style="height: 300px; width: 100%">
      <mui-data-grid
        [rows]="rows"
        [columns]="columns"
        [(sortModel)]="sort"
        [(paginationModel)]="pagination"
        [(rowSelectionModel)]="selection"
        [pageSizeOptions]="[5]"
        [checkboxSelection]="true"
      />
    </div>
    <p>
      {{ t({ en: 'Sort', ru: 'Сортировка' }) }}: {{ sortText() }} ·
      {{ t({ en: 'Page', ru: 'Страница' }) }}: {{ pagination().page + 1 }} ·
      {{ t({ en: 'Selected', ru: 'Выбрано' }) }}: {{ selectedCount() }}
    </p>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridModelsDemo {
  protected readonly t = t;
  protected readonly rows = rows;
  protected readonly columns: GridColDef[] = [
    { field: 'name', headerName: t({ en: 'Name', ru: 'Имя' }), flex: 1 },
    { field: 'age', headerName: t({ en: 'Age', ru: 'Возраст' }), type: 'number', width: 100 },
  ];
  protected readonly sort = signal<GridSortModel>([]);
  protected readonly pagination = signal({ page: 0, pageSize: 5 });
  protected readonly selection = signal<GridRowSelectionModel>({ type: 'include', ids: new Set() });
  protected sortText(): string {
    const [first] = this.sort();
    return first ? `${first.field} ${first.sort}` : '—';
  }
  protected selectedCount(): number {
    return this.selection().ids.size;
  }
}
