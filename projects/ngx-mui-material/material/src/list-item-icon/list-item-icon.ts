import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import ListItemIcon, { type ListItemIconProps } from '@mui/material/ListItemIcon';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `ListItemIcon`.
 *
 * @see https://mui.com/material-ui/react-list-item-icon/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-list-item-icon',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiListItemIcon {
  /** MUI `classes` prop. */
  readonly classes = input<ListItemIconProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ListItemIconProps['className']>();
  /** MUI `sx` prop. */
  readonly sx = input<ListItemIconProps['sx']>();

  readonly react = injectReactComponent(ListItemIcon);
}
