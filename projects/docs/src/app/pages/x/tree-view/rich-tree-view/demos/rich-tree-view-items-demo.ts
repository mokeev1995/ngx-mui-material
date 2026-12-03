import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MuiRichTreeView } from 'ngx-mui-material/x-tree-view';
import { FILES } from '../../sample';

@Component({
  selector: 'docs-rich-tree-view-items-demo',
  imports: [MuiRichTreeView],
  template: ` <mui-rich-tree-view [items]="items" /> `,
  host: { style: 'display: block; width: 100%' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RichTreeViewItemsDemo {
  protected readonly items = FILES;
}
