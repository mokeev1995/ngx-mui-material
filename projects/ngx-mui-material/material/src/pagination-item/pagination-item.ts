import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import PaginationItem, { type PaginationItemProps } from '@mui/material/PaginationItem';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `PaginationItem`, one button of a pagination. `mui-pagination` draws its own items; use this
 * component for a custom layout of page buttons.
 *
 * @see https://mui.com/material-ui/react-pagination-item/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-pagination-item',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiPaginationItem {
  /** MUI `classes` prop. */
  readonly classes = input<PaginationItemProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<PaginationItemProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<PaginationItemProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<PaginationItemProps['component']>();
  /** MUI `disabled` prop. */
  readonly disabled = input<PaginationItemProps['disabled']>();
  /** MUI `nativeButton` prop. */
  readonly nativeButton = input<PaginationItemProps['nativeButton']>();
  /** MUI `page` prop. */
  readonly page = input<PaginationItemProps['page']>();
  /** MUI `selected` prop. */
  readonly selected = input<PaginationItemProps['selected']>();
  /** MUI `shape` prop. */
  readonly shape = input<PaginationItemProps['shape']>();
  /** MUI `size` prop. */
  readonly size = input<PaginationItemProps['size']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<PaginationItemProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<PaginationItemProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<PaginationItemProps['sx']>();
  /** MUI `type` prop. */
  readonly type = input<PaginationItemProps['type']>();
  /** MUI `variant` prop. */
  readonly variant = input<PaginationItemProps['variant']>();

  readonly react = injectReactComponent(PaginationItem);
}
