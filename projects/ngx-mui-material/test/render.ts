import {
  ApplicationRef,
  EnvironmentInjector,
  createComponent,
  type ComponentRef,
  type Provider,
  type Type,
  type EnvironmentProviders,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { MuiFeature } from 'ngx-mui-material';
import { provideMuiTesting } from 'ngx-mui-material/testing';
import { settle } from './act';

/** Options of {@link renderWrapper}. */
export interface RenderWrapperOptions {
  /** Inputs set before the first render (template names, aliases included). */
  readonly inputs?: Readonly<Record<string, unknown>>;
  /** Text projected as content (`<ng-content>` → `children`). */
  readonly content?: string;
  /** Extra providers (after `provideMuiTesting()`). */
  readonly providers?: readonly (Provider | EnvironmentProviders)[];
  /** Features of `provideMui()` for the test, such as `withDatePickers()`. */
  readonly features?: readonly MuiFeature[];
}

/** A wrapper created by {@link renderWrapper}. */
export interface RenderedWrapper<T> {
  readonly ref: ComponentRef<T>;
  readonly instance: T;
  /** The wrapper's host element (attached to `document.body`). */
  readonly host: HTMLElement;
  /** Sets an input and flushes Angular and React. */
  setInput(name: string, value: unknown): Promise<void>;
  /** Destroys the wrapper and flushes. */
  destroy(): Promise<void>;
}

/**
 * Creates a wrapper component directly (no host template, so it works with AOT and any wrapper),
 * with `provideMuiTesting()`, attaches it to the document and flushes Angular and React.
 */
export async function renderWrapper<T>(
  type: Type<T>,
  options: RenderWrapperOptions = {},
): Promise<RenderedWrapper<T>> {
  TestBed.configureTestingModule({
    providers: [
      provideMuiTesting(...(options.features ?? [])),
      ...((options.providers ?? []) as Provider[]),
    ],
  });
  const appRef = TestBed.inject(ApplicationRef);
  const ref = createComponent(type, {
    environmentInjector: TestBed.inject(EnvironmentInjector),
    projectableNodes:
      options.content === undefined ? undefined : [[document.createTextNode(options.content)]],
  });
  for (const [name, value] of Object.entries(options.inputs ?? {})) ref.setInput(name, value);
  appRef.attachView(ref.hostView);
  const host = ref.location.nativeElement as HTMLElement;
  document.body.appendChild(host);
  await settle(4);
  return {
    ref,
    instance: ref.instance,
    host,
    async setInput(name, value) {
      ref.setInput(name, value);
      await settle();
    },
    async destroy() {
      ref.destroy();
      host.remove();
      await settle();
    },
  };
}

/**
 * Creates a host component (a spec's own template) with `provideMuiTesting()` and flushes Angular
 * and React until nested wrappers have mounted.
 */
export async function renderHost<T>(
  type: Type<T>,
  providers: readonly (Provider | EnvironmentProviders)[] = [],
  features: readonly MuiFeature[] = [],
) {
  TestBed.configureTestingModule({
    providers: [provideMuiTesting(...features), ...(providers as Provider[])],
  });
  const fixture = TestBed.createComponent(type);
  await settle(4);
  return { fixture, host: fixture.componentInstance, el: fixture.nativeElement as HTMLElement };
}
