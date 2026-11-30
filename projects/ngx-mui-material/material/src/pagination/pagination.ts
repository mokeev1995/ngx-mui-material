import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import Pagination, { type PaginationProps } from '@mui/material/Pagination';
import { MUI_DOM_ATTRIBUTES, ɵsecondArgument } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Pagination`. `[(page)]` is the current page, always controlled (it starts at 1; there is no
 * `defaultPage`, because switching from uncontrolled to controlled breaks MUI). `renderItem` is a React render prop that receives the item's props.
 *
 * @see https://mui.com/material-ui/react-pagination/
 *
 * @muiExclude defaultPage — uncontrolled default of the "page" model
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-pagination',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiPagination {
  /** MUI `boundaryCount` prop. */
  readonly boundaryCount = input<PaginationProps['boundaryCount']>();
  /** MUI `classes` prop. */
  readonly classes = input<PaginationProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<PaginationProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<PaginationProps['color']>();
  /** MUI `componentName` prop. */
  readonly componentName = input<PaginationProps['componentName']>();
  /** MUI `count` prop. */
  readonly count = input<PaginationProps['count']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<PaginationProps['disabled']>();
  /** MUI `getItemAriaLabel` prop. */
  readonly getItemAriaLabel = input<PaginationProps['getItemAriaLabel']>();
  /** MUI `hideNextButton` prop. */
  readonly hideNextButton = input<PaginationProps['hideNextButton']>();
  /** MUI `hidePrevButton` prop. */
  readonly hidePrevButton = input<PaginationProps['hidePrevButton']>();
  /** MUI `renderItem` prop. */
  readonly renderItem = input<PaginationProps['renderItem']>();
  /** MUI `shape` prop. */
  readonly shape = input<PaginationProps['shape']>();
  /** MUI `showFirstButton` prop. */
  readonly showFirstButton = input<PaginationProps['showFirstButton']>();
  /** MUI `showLastButton` prop. */
  readonly showLastButton = input<PaginationProps['showLastButton']>();
  /** MUI `siblingCount` prop. */
  readonly siblingCount = input<PaginationProps['siblingCount']>();
  /** MUI `size` prop. */
  readonly size = input<PaginationProps['size']>();
  /** MUI `sx` prop. */
  readonly sx = input<PaginationProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<PaginationProps['variant']>();
  /** MUI `page`, two-way: `[(page)]`. */
  readonly page = model<PaginationProps['page']>(1);

  readonly react = injectReactComponent(Pagination, {
    outputs: {
      pageChange: { prop: 'onChange', map: ɵsecondArgument },
    },
  });
}
