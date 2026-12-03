import { ChangeDetectionStrategy, Component, input, model, type InputSignal } from '@angular/core';
import { QuickFilter, type QuickFilterProps } from '@mui/x-data-grid';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent } from 'ngx-react-interop';

/**
 * MUI `QuickFilter`.
 *
 * @muiExclude defaultExpanded — uncontrolled default of the "expanded" model
 */
@Component({
  selector: 'mui-grid-quick-filter',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiGridQuickFilter {
  /** MUI `className` prop. */
  readonly className: InputSignal<QuickFilterProps['className']> =
    input<QuickFilterProps['className']>();
  /** MUI `debounceMs` prop. */
  readonly debounceMs = input<QuickFilterProps['debounceMs']>();
  /** MUI `formatter` prop. */
  readonly formatter = input<QuickFilterProps['formatter']>();
  /** MUI `parser` prop. */
  readonly parser = input<QuickFilterProps['parser']>();
  /** MUI `render` prop. */
  readonly render: InputSignal<QuickFilterProps['render']> = input<QuickFilterProps['render']>();
  /** MUI `expanded`, two-way: `[(expanded)]`. */
  readonly expanded = model<QuickFilterProps['expanded']>();

  readonly react = injectReactComponent(QuickFilter);
}
