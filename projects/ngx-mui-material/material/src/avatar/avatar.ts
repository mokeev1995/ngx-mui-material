import { ChangeDetectionStrategy, Component, TemplateRef, input, viewChild } from '@angular/core';
import Avatar, { type AvatarProps } from '@mui/material/Avatar';
import { MUI_DOM_ATTRIBUTES, ɵcollectableChild } from 'ngx-mui-material';
import { AVATAR_GROUP_COLLECTOR } from '../internal/avatar-group-collector';

/**
 * MUI `Avatar`.
 *
 * @see https://mui.com/material-ui/react-avatar/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-avatar',
  template: '<ng-template #content><ng-content /></ng-template>',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiAvatar {
  /** MUI `alt` prop. */
  readonly alt = input<AvatarProps['alt']>();
  /** MUI `classes` prop. */
  readonly classes = input<AvatarProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<AvatarProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<AvatarProps['component']>();
  /** MUI `sizes` prop. */
  readonly sizes = input<AvatarProps['sizes']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<AvatarProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<AvatarProps['slots']>();
  /** MUI `src` prop. */
  readonly src = input<AvatarProps['src']>();
  /** MUI `srcSet` prop. */
  readonly srcSet = input<AvatarProps['srcSet']>();
  /** MUI `sx` prop. */
  readonly sx = input<AvatarProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<AvatarProps['variant']>();
  /**
   * Looks at the content after every render, so the avatar switches between MUI's fallback (the
   * person icon, the first letter of `alt`) and its content when the content comes and goes. Off by
   * default: the content is checked once, after the first render. Turning it on renders a hidden
   * view after every render for an avatar without content, which costs performance in long lists.
   */
  readonly watchContent = input(false);

  private readonly content = viewChild<TemplateRef<unknown>>('content');

  readonly child = ɵcollectableChild(AVATAR_GROUP_COLLECTOR, Avatar, {
    exclude: ['watchContent'],
    content: () => this.content(),
    probe: true,
    watch: () => this.watchContent(),
  });
}
