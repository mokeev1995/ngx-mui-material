import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import Stack, { type StackProps } from '@mui/material/Stack';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Stack`.
 *
 * @see https://mui.com/material-ui/react-stack/
 *
 * @muiExclude divider — MUI inserts it between React children, but projected content is one element: put a `mui-divider` between the items
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-stack',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiStack {
  /** MUI `classes` prop. */
  readonly classes = input<StackProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<StackProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<StackProps['component']>();
  /** MUI `direction` prop. */
  readonly direction = input<StackProps['direction']>();
  /** MUI `spacing` prop. */
  readonly spacing = input<StackProps['spacing']>();
  /** MUI `sx` prop. */
  readonly sx = input<StackProps['sx']>();
  /**
   * MUI `useFlexGap` prop. Unlike MUI it is `true` by default: the projected items sit inside a
   * `display: contents` element, so MUI's margin-based spacing (`> * ~ *`) cannot reach them, while
   * the flex `gap` can.
   */
  readonly useFlexGap = input<StackProps['useFlexGap']>(true);

  readonly react = injectReactComponent(Stack);
}
