import { ChangeDetectionStrategy, Component, contentChildren, input } from '@angular/core';
import Breadcrumbs, { type BreadcrumbsProps } from '@mui/material/Breadcrumbs';
import {
  MUI_DOM_ATTRIBUTES,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { BREADCRUMBS_CHILD, BREADCRUMBS_COLLECTOR } from '../internal/breadcrumbs-collector';

/**
 * MUI `Breadcrumbs`. Its items are the `mui-link` and `mui-typography` placed directly in it (ADR 0004):
 * the breadcrumbs wrap each in a list item, put the separators between them and collapse a long
 * path with `maxItems`. Anything else in it is not rendered.
 *
 * @see https://mui.com/material-ui/react-breadcrumbs/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-breadcrumbs',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [ɵprovideCollector(BREADCRUMBS_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiBreadcrumbs {
  /** MUI `classes` prop. */
  readonly classes = input<BreadcrumbsProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<BreadcrumbsProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<BreadcrumbsProps['component']>();
  /** MUI `expandText` prop. */
  readonly expandText = input<BreadcrumbsProps['expandText']>();
  /** MUI `itemsAfterCollapse` prop. */
  readonly itemsAfterCollapse = input<BreadcrumbsProps['itemsAfterCollapse']>();
  /** MUI `itemsBeforeCollapse` prop. */
  readonly itemsBeforeCollapse = input<BreadcrumbsProps['itemsBeforeCollapse']>();
  /** MUI `maxItems` prop. */
  readonly maxItems = input<BreadcrumbsProps['maxItems']>();
  /** MUI `separator` prop. */
  readonly separator = input<BreadcrumbsProps['separator']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<BreadcrumbsProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<BreadcrumbsProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<BreadcrumbsProps['sx']>();

  private readonly collector = ɵinjectCollector(BREADCRUMBS_COLLECTOR);

  private readonly parts = contentChildren(BREADCRUMBS_CHILD, { descendants: true });

  readonly react = injectReactComponent(Breadcrumbs, {
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.parts().map((part) => part.child),
      ),
    }),
  });
}
