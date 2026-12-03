import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton } from 'ngx-mui-material/material';
import { MuiDataGrid, MuiGridSlot } from 'ngx-mui-material/x-data-grid';
import type { GridColDef } from '@mui/x-data-grid';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-data-grid-overlays-demo',
  imports: [MuiDataGrid, MuiGridSlot, MuiButton],
  template: `
    <mui-button variant="outlined" (click)="loading.set(!loading())">
      {{ t({ en: 'Toggle loading', ru: 'Переключить загрузку' }) }}
    </mui-button>
    <div style="height: 220px; width: 100%; margin-top: 8px">
      <mui-data-grid [rows]="[]" [columns]="columns" [loading]="loading()" [hideFooter]="true">
        <ng-template muiGridSlot="noRowsOverlay">
          <div style="padding: 16px; text-align: center">
            {{ t({ en: 'Nothing to show yet', ru: 'Пока нечего показывать' }) }}
          </div>
        </ng-template>
        <ng-template muiGridSlot="loadingOverlay">
          <div style="padding: 16px; text-align: center">
            {{ t({ en: 'Loading…', ru: 'Загрузка…' }) }}
          </div>
        </ng-template>
      </mui-data-grid>
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridOverlaysDemo {
  protected readonly t = t;
  protected readonly loading = signal(false);
  protected readonly columns: GridColDef[] = [
    { field: 'name', headerName: t({ en: 'Name', ru: 'Имя' }), flex: 1 },
  ];
}
