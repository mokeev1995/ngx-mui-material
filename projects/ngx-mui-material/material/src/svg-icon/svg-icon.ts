import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import SvgIcon, { type SvgIconProps } from '@mui/material/SvgIcon';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';
import { createElement } from 'react';

/**
 * MUI `SvgIcon`. What is drawn comes from `path` (the `d` of one or several `<path>`s): content
 * projected into an `<svg>` would be HTML nodes, which the browser does not render there.
 *
 * @see https://mui.com/material-ui/react-svg-icon/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-svg-icon',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiSvgIcon {
  /** MUI `classes` prop. */
  readonly classes = input<SvgIconProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<SvgIconProps['className']>();
  /** MUI `color` prop. */
  readonly color = input<SvgIconProps['color']>();
  /** MUI `component` prop. */
  readonly component = input<SvgIconProps['component']>();
  /** MUI `fontSize` prop. */
  readonly fontSize = input<SvgIconProps['fontSize']>();
  /** MUI `htmlColor` prop. */
  readonly htmlColor = input<SvgIconProps['htmlColor']>();
  /** MUI `inheritViewBox` prop. */
  readonly inheritViewBox = input<SvgIconProps['inheritViewBox']>();
  /** MUI `shapeRendering` prop. */
  readonly shapeRendering = input<SvgIconProps['shapeRendering']>();
  /** MUI `sx` prop. */
  readonly sx = input<SvgIconProps['sx']>();
  /** MUI `titleAccess` prop. */
  readonly titleAccess = input<SvgIconProps['titleAccess']>();
  /** MUI `viewBox` prop. */
  readonly viewBox = input<SvgIconProps['viewBox']>();

  /** The `d` attribute of the icon's `<path>` (or of each of them). */
  readonly path = input<string | readonly string[]>();

  readonly react = injectReactComponent(SvgIcon, {
    exclude: ['path'],
    props: () => {
      const path = this.path();
      if (path === undefined) return {};
      const paths = typeof path === 'string' ? [path] : path;
      return { children: paths.map((d, index) => createElement('path', { key: index, d })) };
    },
  });
}
