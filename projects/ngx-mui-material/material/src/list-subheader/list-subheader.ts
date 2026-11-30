import { ChangeDetectionStrategy, Component, TemplateRef, input, viewChild } from '@angular/core';
import ListSubheader, { type ListSubheaderProps } from '@mui/material/ListSubheader';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { LIST_COLLECTOR, LIST_CHILD } from '../internal/list-collector';

/**
 * MUI `ListSubheader`.
 *
 * @see https://mui.com/material-ui/react-list-subheader/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-list-subheader',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [{ provide: LIST_CHILD, useExisting: MuiListSubheader }],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiListSubheader {
  /** MUI `classes` prop. */
  readonly classes = input<ListSubheaderProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ListSubheaderProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<ListSubheaderProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<ListSubheaderProps['component']>();
  /** MUI `disableGutters` prop. */
  readonly disableGutters = input<ListSubheaderProps['disableGutters']>();
  /** MUI `disableSticky` prop. */
  readonly disableSticky = input<ListSubheaderProps['disableSticky']>();
  /** MUI `inset` prop. */
  readonly inset = input<ListSubheaderProps['inset']>();
  /** MUI `sx` prop. */
  readonly sx = input<ListSubheaderProps['sx']>();

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(LIST_COLLECTOR, ListSubheader, {
    content: () => this.content(),
  });
}
