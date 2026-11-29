import { ChangeDetectionStrategy, Component, contentChildren, input } from '@angular/core';
import AvatarGroup, { type AvatarGroupProps } from '@mui/material/AvatarGroup';
import {
  MUI_DOM_ATTRIBUTES,
  ɵinjectCollector,
  ɵprovideCollector,
  ɵrenderCollected,
} from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { AVATAR_GROUP_COLLECTOR } from '../internal/avatar-group-collector';
import { MuiAvatar } from '../avatar/avatar';

/**
 * MUI `AvatarGroup`. Its `mui-avatar` children are rendered by the group (ADR 0004), so `max`,
 * `total`, `spacing` and the stacking order work as in MUI.
 *
 * @see https://mui.com/material-ui/react-avatar-group/
 */
@Component({
  selector: 'mui-avatar-group',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  providers: [ɵprovideCollector(AVATAR_GROUP_COLLECTOR)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiAvatarGroup {
  /** MUI `classes` prop. */
  readonly classes = input<AvatarGroupProps['classes']>();
  /** MUI `component` prop. */
  readonly component = input<AvatarGroupProps['component']>();
  /** MUI `max` prop. */
  readonly max = input<AvatarGroupProps['max']>();
  /** MUI `renderSurplus` prop. */
  readonly renderSurplus = input<AvatarGroupProps['renderSurplus']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<AvatarGroupProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<AvatarGroupProps['slots']>();
  /** MUI `spacing` prop. */
  readonly spacing = input<AvatarGroupProps['spacing']>();
  /** MUI `sx` prop. */
  readonly sx = input<AvatarGroupProps['sx']>();
  /** MUI `total` prop. */
  readonly total = input<AvatarGroupProps['total']>();
  /** MUI `variant` prop. */
  readonly variant = input<AvatarGroupProps['variant']>();

  private readonly collector = ɵinjectCollector(AVATAR_GROUP_COLLECTOR);

  private readonly avatars = contentChildren(MuiAvatar, { descendants: true });

  readonly react = injectReactComponent(AvatarGroup, {
    props: () => ({
      children: ɵrenderCollected(
        this.collector,
        this.avatars().map((avatar) => avatar.child),
      ),
    }),
  });
}
