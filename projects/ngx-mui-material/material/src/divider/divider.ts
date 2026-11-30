import { ChangeDetectionStrategy, Component, TemplateRef, input, viewChild } from '@angular/core';
import Divider, { type DividerProps } from '@mui/material/Divider';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { LIST_CHILD, LIST_COLLECTOR } from '../internal/list-collector';

/**
 * MUI `Divider`. Inside a `mui-list` it is a child of the list (ADR 0004), so `component="li"` gives
 * `ul > li` without a wrapper in between.
 *
 * @see https://mui.com/material-ui/react-divider/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-divider',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: LIST_CHILD, useExisting: MuiDivider }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiDivider {
  /** MUI `absolute` prop. */
  readonly absolute = input<DividerProps['absolute']>();
  /** MUI `classes` prop. */
  readonly classes = input<DividerProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<DividerProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<DividerProps['component']>();
  /** MUI `flexItem` prop. */
  readonly flexItem = input<DividerProps['flexItem']>();
  /** MUI `orientation` prop. */
  readonly orientation = input<DividerProps['orientation']>();
  /** MUI `sx` prop. */
  readonly sx = input<DividerProps['sx']>();
  /** MUI `textAlign` prop. */
  readonly textAlign = input<DividerProps['textAlign']>();
  /** MUI `variant` prop. */
  readonly variant = input<DividerProps['variant']>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(LIST_COLLECTOR, Divider, {
    content: () => this.content(),
    probe: true,
  });
}
