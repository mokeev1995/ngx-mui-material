import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiDataGrid } from 'ngx-mui-material/x-data-grid';
import { ruRU } from '@mui/x-data-grid/locales';
import { DOCS_LOCALE, t } from '../../../../../i18n/i18n';
import { manyPeople, personColumns } from '../../sample';

@Component({
  selector: 'docs-data-grid-accessibility-basic-demo',
  imports: [MuiDataGrid],
  template: `
    <div style="height: 340px; width: 100%">
      <mui-data-grid
        [aria-label]="label"
        [rows]="rows"
        [columns]="columns"
        [localeText]="localeText"
        [pageSizeOptions]="[5, 10]"
        [initialState]="{ pagination: { paginationModel: { pageSize: 5 } } }"
        [checkboxSelection]="true"
      />
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridAccessibilityBasicDemo {
  protected readonly label = t({ en: 'People table', ru: 'Таблица людей' });
  protected readonly rows = manyPeople(30);
  protected readonly columns = personColumns();
  // The English texts are the default; `ruRU` carries the Russian ones.
  protected readonly localeText =
    DOCS_LOCALE === 'ru' ? ruRU.components.MuiDataGrid.defaultProps.localeText : undefined;
}
