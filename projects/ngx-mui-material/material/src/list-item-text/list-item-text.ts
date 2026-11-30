import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import ListItemText, { type ListItemTextProps } from '@mui/material/ListItemText';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `ListItemText`.
 *
 * @see https://mui.com/material-ui/react-list-item-text/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-list-item-text',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiListItemText {
  /** MUI `classes` prop. */
  readonly classes = input<ListItemTextProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ListItemTextProps['className']>();
  /** MUI `disableTypography` prop. */
  readonly disableTypography = input<ListItemTextProps['disableTypography']>();
  /** MUI `inset` prop. */
  readonly inset = input<ListItemTextProps['inset']>();
  /** MUI `primary` prop. */
  readonly primary = input<ListItemTextProps['primary']>();
  /** MUI `secondary` prop. */
  readonly secondary = input<ListItemTextProps['secondary']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<ListItemTextProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<ListItemTextProps['slots']>();
  /** MUI `sx` prop. */
  readonly sx = input<ListItemTextProps['sx']>();

  readonly react = injectReactComponent(ListItemText);
}
