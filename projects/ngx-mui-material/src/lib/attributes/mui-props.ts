import { Directive, input } from '@angular/core';
import { contributeReactProps } from 'ngx-react-interop';

/**
 * Passes any props to the MUI component of the element: an escape hatch for props a wrapper does
 * not declare as inputs (`style`, `data-*`, rarely used DOM attributes). Merged after the
 * wrapper's inputs, so it wins over them.
 *
 * @example
 * ```html
 * <mui-button [muiProps]="{ style: { minWidth: 0 }, 'data-track': 'save' }">Save</mui-button>
 * ```
 */
@Directive({ selector: '[muiProps]' })
export class MuiProps {
  /** Props for the MUI component. */
  readonly muiProps = input<Readonly<Record<string, unknown>> | null | undefined>();

  constructor() {
    contributeReactProps(() => ({ ...this.muiProps() }));
  }
}
