import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton } from 'ngx-mui-material/material';
import { MuiDataGrid } from 'ngx-mui-material/x-data-grid';
import type { GridDensity } from '@mui/x-data-grid';
import { t } from '../../../../../i18n/i18n';
import { manyPeople, personColumns } from '../../sample';

@Component({
  selector: 'docs-data-grid-layout-basic-demo',
  imports: [MuiDataGrid, MuiButton],
  template: `
    <div style="display: flex; gap: 8px; margin-bottom: 8px">
      @for (option of densities; track option.value) {
        <mui-button
          size="small"
          [variant]="density() === option.value ? 'contained' : 'outlined'"
          (click)="density.set(option.value)"
          >{{ option.label }}</mui-button
        >
      }
    </div>
    <div style="height: 320px; width: 100%">
      <mui-data-grid
        aria-label="Layout"
        [rows]="rows"
        [columns]="columns"
        [(density)]="density"
        [hideFooter]="true"
      />
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridLayoutBasicDemo {
  protected readonly rows = manyPeople(500);
  protected readonly columns = personColumns();
  protected readonly density = signal<GridDensity>('standard');
  protected readonly densities: { value: GridDensity; label: string }[] = [
    { value: 'compact', label: t({ en: 'Compact', ru: 'Компактно' }) },
    { value: 'standard', label: t({ en: 'Standard', ru: 'Обычно' }) },
    { value: 'comfortable', label: t({ en: 'Comfortable', ru: 'Свободно' }) },
  ];
}
