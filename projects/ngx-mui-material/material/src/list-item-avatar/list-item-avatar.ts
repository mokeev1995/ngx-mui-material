import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import ListItemAvatar, { type ListItemAvatarProps } from '@mui/material/ListItemAvatar';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `ListItemAvatar`.
 *
 * @see https://mui.com/material-ui/react-list-item-avatar/
 *
 * @muiExclude ref — ref: use the bridge ref or a dedicated helper
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-list-item-avatar',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiListItemAvatar {
  /** MUI `classes` prop. */
  readonly classes = input<ListItemAvatarProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ListItemAvatarProps['className']>();
  /** MUI `sx` prop. */
  readonly sx = input<ListItemAvatarProps['sx']>();

  readonly react = injectReactComponent(ListItemAvatar);
}
