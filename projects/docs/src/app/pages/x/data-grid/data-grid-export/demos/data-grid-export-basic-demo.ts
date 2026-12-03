import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiDataGrid,
  MuiGridExportCsv,
  MuiGridExportPrint,
  MuiGridSlot,
  MuiGridToolbar,
} from 'ngx-mui-material/x-data-grid';
import { people, personColumns } from '../../sample';

@Component({
  selector: 'docs-data-grid-export-basic-demo',
  imports: [MuiDataGrid, MuiGridSlot, MuiGridToolbar, MuiGridExportCsv, MuiGridExportPrint],
  template: `
    <div style="height: 320px; width: 100%">
      <mui-data-grid aria-label="Export" [rows]="rows" [columns]="columns" [hideFooter]="true">
        <ng-template muiGridSlot="toolbar">
          <mui-grid-toolbar>
            <mui-grid-export-csv [options]="{ fileName: 'people', utf8WithBom: true }"
              >CSV</mui-grid-export-csv
            >
            <mui-grid-export-print>Print</mui-grid-export-print>
          </mui-grid-toolbar>
        </ng-template>
      </mui-data-grid>
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridExportBasicDemo {
  protected readonly rows = people;
  protected readonly columns = personColumns();
}
