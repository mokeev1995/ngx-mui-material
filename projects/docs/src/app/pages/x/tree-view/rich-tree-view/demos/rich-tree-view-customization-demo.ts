import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiRichTreeView } from 'ngx-mui-material/x-tree-view';
import { FILES } from '../../sample';

@Component({
  selector: 'docs-rich-tree-view-customization-demo',
  imports: [MuiRichTreeView],
  template: `
    <mui-rich-tree-view
      [items]="items"
      [itemChildrenIndentation]="32"
      [itemHeight]="40"
      [sx]="{ maxWidth: 320 }"
    />
  `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RichTreeViewCustomizationDemo {
  protected readonly items = FILES;
}
