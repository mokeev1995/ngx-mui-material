import { Directive, InjectionToken, computed, inject, input, numberAttribute } from '@angular/core';
import { contributeReactProps } from 'ngx-react-interop';

/** The DOM attributes {@link MuiDomAttributes} passes to React, as React props. */
export interface MuiDomAttributeProps {
  readonly id?: string;
  readonly 'aria-label'?: string;
  readonly 'aria-labelledby'?: string;
  readonly 'aria-describedby'?: string;
  readonly title?: string;
  readonly tabIndex?: number;
  readonly role?: string;
  readonly 'data-testid'?: string;
}

/**
 * Put `{ provide: MUI_MANUAL_DOM_ATTRIBUTES, useValue: true }` in a wrapper's `providers` when the
 * attributes must go somewhere else than the root props (e.g. the `<input>` of a text field): the
 * directive then contributes nothing and the wrapper places {@link MuiDomAttributes.attributes}
 * itself.
 */
export const MUI_MANUAL_DOM_ATTRIBUTES = new InjectionToken<boolean>('MUI_MANUAL_DOM_ATTRIBUTES');

/**
 * Moves common DOM attributes from a wrapper's host element to the MUI element it renders:
 * `id`, `aria-label`, `aria-labelledby`, `aria-describedby`, `title`, `tabindex`, `role` and
 * `data-testid`. The host (which has `display: contents`) loses them, so ids are not duplicated and
 * assistive technology reads the real control. Static attributes and input bindings work
 * (`aria-label="Save"`, `[aria-label]="label"`); an attribute binding (`[attr.aria-label]`) sets the
 * host attribute only and does not reach the MUI element.
 *
 * Wrappers apply it with `hostDirectives: [MUI_DOM_ATTRIBUTES]`.
 */
@Directive({
  host: {
    '[attr.id]': 'null',
    '[attr.aria-label]': 'null',
    '[attr.aria-labelledby]': 'null',
    '[attr.aria-describedby]': 'null',
    '[attr.title]': 'null',
    '[attr.tabindex]': 'null',
    '[attr.role]': 'null',
    '[attr.data-testid]': 'null',
  },
})
export class MuiDomAttributes {
  /** Element id. */
  readonly id = input<string>();
  /** Accessible name. */
  readonly ariaLabel = input<string>(undefined, { alias: 'aria-label' });
  /** Ids of the elements that label the control. */
  readonly ariaLabelledby = input<string>(undefined, { alias: 'aria-labelledby' });
  /** Ids of the elements that describe the control. */
  readonly ariaDescribedby = input<string>(undefined, { alias: 'aria-describedby' });
  /** Advisory title (tooltip of the browser). */
  readonly title = input<string>();
  /** Tab order. */
  readonly tabIndex = input<number | undefined, unknown>(undefined, {
    alias: 'tabindex',
    transform: (value: unknown) => {
      const number = value === '' || value == null ? NaN : numberAttribute(value);
      return Number.isNaN(number) ? undefined : number;
    },
  });
  /** ARIA role. */
  readonly role = input<string>();
  /** Test id. */
  readonly testId = input<string>(undefined, { alias: 'data-testid' });

  /** The attributes as React props; `undefined` when not set. */
  readonly attributes = computed<MuiDomAttributeProps>(() => ({
    id: this.id(),
    'aria-label': this.ariaLabel(),
    'aria-labelledby': this.ariaLabelledby(),
    'aria-describedby': this.ariaDescribedby(),
    title: this.title(),
    tabIndex: this.tabIndex(),
    role: this.role(),
    'data-testid': this.testId(),
  }));

  constructor() {
    // `self`: a wrapper nested in one that places the attributes itself still contributes its own.
    if (!inject(MUI_MANUAL_DOM_ATTRIBUTES, { optional: true, self: true })) {
      contributeReactProps(() => this.attributes());
    }
  }
}

/**
 * `hostDirectives` entry of every wrapper: {@link MuiDomAttributes} with its inputs exposed under
 * their DOM names.
 *
 * @example
 * ```ts
 * @Component({ selector: 'mui-button', hostDirectives: [MUI_DOM_ATTRIBUTES], … })
 * ```
 */
export const MUI_DOM_ATTRIBUTES = {
  directive: MuiDomAttributes,
  inputs: [
    'id',
    'aria-label',
    'aria-labelledby',
    'aria-describedby',
    'title',
    'tabindex',
    'role',
    'data-testid',
  ],
};
