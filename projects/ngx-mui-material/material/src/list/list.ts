import { ChangeDetectionStrategy, Component, contentChildren, input } from '@angular/core';
import List, { type ListProps } from '@mui/material/List';
import {
  MUI_DOM_ATTRIBUTES,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { LIST_COLLECTOR, LIST_CHILD } from '../internal/list-collector';

/**
 * MUI `List`.
 *
 * @see https://mui.com/material-ui/react-list/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-list',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [ɵprovideCollector(LIST_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiList {
  /** MUI `classes` prop. */
  readonly classes = input<ListProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ListProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<ListProps['component']>();
  /** MUI `dense` prop. */
  readonly dense = input<ListProps['dense']>();
  /** MUI `disablePadding` prop. */
  readonly disablePadding = input<ListProps['disablePadding']>();
  /** MUI `subheader` prop. */
  readonly subheader = input<ListProps['subheader']>();
  /** MUI `sx` prop. */
  readonly sx = input<ListProps['sx']>();

  private readonly collector = ɵinjectCollector(LIST_COLLECTOR);

  private readonly items = contentChildren(LIST_CHILD, { descendants: true });

  readonly react = injectReactComponent(List, {
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.items().map((item) => item.child),
      ),
    }),
  });
}
