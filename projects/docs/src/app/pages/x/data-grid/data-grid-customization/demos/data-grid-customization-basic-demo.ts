import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiDataGrid } from 'ngx-mui-material/x-data-grid';
import { people, personColumns } from '../../sample';

@Component({
  selector: 'docs-data-grid-customization-basic-demo',
  imports: [MuiDataGrid],
  template: `
    <div style="height: 320px; width: 100%">
      <mui-data-grid
        aria-label="Customization"
        [rows]="rows"
        [columns]="columns"
        [hideFooter]="true"
        [getRowClassName]="rowClass"
        [sx]="sx"
      />
    </div>
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataGridCustomizationBasicDemo {
  protected readonly rows = people;
  protected readonly columns = personColumns();
  protected readonly rowClass = (params: { indexRelativeToCurrentPage: number }) =>
    params.indexRelativeToCurrentPage % 2 ? 'docs-odd' : 'docs-even';
  protected readonly sx = {
    '& .MuiDataGrid-columnHeaders': { backgroundColor: 'action.hover' },
    '& .docs-odd': { backgroundColor: 'action.selected' },
  };
}
