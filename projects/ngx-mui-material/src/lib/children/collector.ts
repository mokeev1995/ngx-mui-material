import {
  InjectionToken,
  inject,
  type Provider,
  type Signal,
  type TemplateRef,
} from '@angular/core';
import {
  injectReactComponent,
  injectReactProps,
  type InjectReactComponentOptions,
} from 'ngx-react-interop';
import { AngularTemplate } from 'ngx-react-interop/react';
import { createElement, type ComponentProps, type ComponentType, type ReactElement } from 'react';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyComponent = ComponentType<any>;

/**
 * A token that marks "my children of a given kind are rendered by me" (ADR 0004). One per kind of
 * parent, so a child only obeys the parent it belongs to.
 *
 * @internal used by wrappers of MUI components that clone or structure their children.
 */
export function ɵcreateCollector(kind: string): InjectionToken<true> {
  return new InjectionToken<true>(`MUI collector: ${kind}`);
}

/**
 * Provider for the collecting parent's `providers`.
 *
 * @internal
 */
export function ɵprovideCollector(token: InjectionToken<true>): Provider {
  return { provide: token, useValue: true };
}

/** A child as its collecting parent renders it. @internal */
export interface ɵCollectedChild<C extends AnyComponent = AnyComponent> {
  /** The React component to render. */
  readonly component: C;
  /** Its props (inputs, outputs, contributed props). */
  readonly props: Signal<Partial<ComponentProps<C>>>;
  /** Template with the child's projected content, rendered as `children`. */
  readonly content?: Signal<TemplateRef<unknown> | undefined>;
}

/** What {@link ɵcollectableChild} returns. @internal */
export interface ɵCollectableChild<C extends AnyComponent> extends ɵCollectedChild<C> {
  /** Whether a collecting parent renders this child (otherwise it mounted itself). */
  readonly collected: boolean;
}

/**
 * Makes the current component a child that a collecting parent can render: its props are always
 * computed with `injectReactProps`; without a parent providing `token` it also mounts itself with
 * `injectReactComponent`, like any wrapper. Call it in a field initializer.
 *
 * @internal
 */
export function ɵcollectableChild<C extends AnyComponent>(
  token: InjectionToken<true>,
  component: C,
  options: InjectReactComponentOptions<C> = {},
): ɵCollectableChild<C> {
  const collected = inject(token, { optional: true }) === true;
  const props = injectReactProps(component, options);
  if (!collected) injectReactComponent(component, options);
  return { component, props, collected };
}

/**
 * React elements for collected children, keyed by position: pass them as the parent's `children`.
 *
 * @internal
 */
export function ɵrenderCollected(children: readonly ɵCollectedChild[]): ReactElement[] {
  return children.map((child, key) => {
    const template = child.content?.();
    return createElement(
      child.component,
      { key, ...child.props() },
      template ? createElement(AngularTemplate, { template }) : undefined,
    );
  });
}
