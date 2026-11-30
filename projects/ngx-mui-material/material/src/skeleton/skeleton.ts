import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import Skeleton, { type SkeletonProps } from '@mui/material/Skeleton';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `Skeleton`. A placeholder while content loads; with content inside it takes the size of that content.
 *
 * @see https://mui.com/material-ui/react-skeleton/
 *
 * @muiExclude style — inline style: [muiProps]
 */
@Component({
  selector: 'mui-skeleton',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiSkeleton {
  /** MUI `animation` prop. */
  readonly animation = input<SkeletonProps['animation']>();
  /** MUI `classes` prop. */
  readonly classes = input<SkeletonProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<SkeletonProps['className']>();
  /** MUI `component` prop. */
  readonly component = input<SkeletonProps['component']>();
  /** MUI `height` prop. */
  readonly height = input<SkeletonProps['height']>();
  /** MUI `sx` prop. */
  readonly sx = input<SkeletonProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<SkeletonProps['variant']>();
  /** MUI `width` prop. */
  readonly width = input<SkeletonProps['width']>();

  readonly react = injectReactComponent(Skeleton);
}
