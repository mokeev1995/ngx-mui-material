import { isPlatformBrowser } from '@angular/common';
import {
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterEveryRender,
  InjectionToken,
  computed,
  inject,
  signal,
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

/** A child as its collecting parent renders it. @internal */
export interface ɵCollectedChild<C extends AnyComponent = AnyComponent> {
  /** Stable React key: React keeps the child's element (and state) when others come and go. */
  readonly key: string;
  /** The React component to render. */
  readonly component: C;
  /** Its props (inputs, outputs, contributed props). */
  readonly props: Signal<Partial<ComponentProps<C>>>;
  /** Template with the child's projected content, rendered as `children`. */
  readonly content?: Signal<TemplateRef<unknown> | undefined>;
}

/**
 * The children registered with a collecting parent (ADR 0004). Children register themselves, so a
 * child nested in another component's template inside the parent is rendered too.
 *
 * @internal
 */
export class ɵCollector {
  private readonly registered = signal<readonly ɵCollectedChild[]>([]);

  /** Registered children, in registration order. */
  readonly children = this.registered.asReadonly();

  /** Registers a child; returns the function that unregisters it. */
  add(child: ɵCollectedChild): () => void {
    this.registered.update((children) => [...children, child]);
    return () => this.registered.update((children) => children.filter((c) => c !== child));
  }
}

/**
 * A token that marks "my children of a given kind are rendered by me". One per kind of parent, so a
 * child only obeys the parent it belongs to.
 *
 * @internal used by wrappers of MUI components that clone or structure their children.
 */
export function ɵcreateCollector(kind: string): InjectionToken<ɵCollector> {
  return new InjectionToken<ɵCollector>(`MUI collector: ${kind}`);
}

/** Provider for the collecting parent's `providers`. @internal */
export function ɵprovideCollector(token: InjectionToken<ɵCollector>): Provider {
  return { provide: token, useFactory: () => new ɵCollector() };
}

/** The collector the current (parent) component provides. @internal */
export function ɵinjectCollector(token: InjectionToken<ɵCollector>): ɵCollector {
  return inject(token, { self: true });
}

/** Options of {@link ɵcollectableChild}. @internal */
export interface ɵCollectableChildOptions<
  C extends AnyComponent,
> extends InjectReactComponentOptions<C> {
  /** The template with the child's projected content (`<ng-template #content><ng-content /></ng-template>`). */
  readonly content?: () => TemplateRef<unknown> | undefined;
  /**
   * Whether to look at what the content projects and render nothing (not even `children`) when it
   * is empty, so the component can show its own fallback (an Avatar's icon). Costs one rendered
   * view for a child that has no content; off, the content is always rendered.
   */
  readonly probe?: boolean;
  /**
   * Whether to look at the content after every render, not only after the first. Costs a rendered
   * view per render for a child that has no content, so it is off unless the user asks for it.
   */
  readonly watch?: () => boolean;
}

/** What {@link ɵcollectableChild} returns. @internal */
export interface ɵCollectableChild<C extends AnyComponent> extends ɵCollectedChild<C> {
  /** Whether a collecting parent renders this child (otherwise it mounted itself). */
  readonly collected: boolean;
}

let nextKey = 0;

const ELEMENT_NODE = 1;
const TEXT_NODE = 3;
/** An element or a text that is not blank; Angular's anchor comments (`@if`, `ng-template`) are not. */
const isContent = (node: Node): boolean =>
  node.nodeType === ELEMENT_NODE ||
  (node.nodeType === TEXT_NODE && (node.textContent ?? '').trim() !== '');

/**
 * Makes the current component a child that a collecting parent can render: its props are always
 * computed with `injectReactProps`; inside a parent providing `token` it registers with the parent
 * and does not mount, otherwise it mounts itself with `injectReactComponent`, like any wrapper.
 * Call it in a field initializer.
 *
 * @internal
 */
export function ɵcollectableChild<C extends AnyComponent>(
  token: InjectionToken<ɵCollector>,
  component: C,
  { content, probe, watch, ...options }: ɵCollectableChildOptions<C> = {},
): ɵCollectableChild<C> {
  // `skipSelf`: a child may provide the token for its own content (a boundary), not for itself.
  const collector = inject(token, { optional: true, skipSelf: true });
  const template = content ? computed(content) : undefined;
  // Whether the template projects anything. A template is a black box: an empty one is rendered to
  // see what it projects (its nodes are free then); a filled one is mounted by React, so its nodes
  // are read in place. Once after the first render, and after every render with `watch`. The server
  // runs no render hooks: it looks once, when the content is first needed.
  const browser = isPlatformBrowser(inject(PLATFORM_ID));
  const hasContent = signal(!probe || !browser);
  let serverFound: boolean | undefined;
  let nodes: readonly Node[] = [];
  let checked = false;
  afterEveryRender(() => {
    const current = template?.();
    if (!probe || !current || (checked && !watch?.())) return;
    checked = true;
    if (!hasContent()) {
      const view = current.createEmbeddedView({});
      view.detectChanges();
      nodes = view.rootNodes;
      const found = nodes.some(isContent);
      view.destroy();
      if (found) hasContent.set(true);
    } else {
      const container = nodes.find((node) => node.parentNode)?.parentNode;
      if (container && !Array.from(container.childNodes).some(isContent)) hasContent.set(false);
    }
  });
  const own = injectReactProps(component, options);
  const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  // A collected child's host is not in the DOM, so its `(click)` cannot hear the click: pass it on.
  const forwardClick = (event: { nativeEvent?: Event }) =>
    host.dispatchEvent(new MouseEvent('click', (event.nativeEvent ?? event) as MouseEventInit));
  const child: ɵCollectableChild<C> = {
    key: `mui-child-${nextKey++}`,
    component,
    props: collector
      ? computed(
          () => ({ onClick: forwardClick, ...own() }) as unknown as Partial<ComponentProps<C>>,
        )
      : own,
    content: template
      ? computed(() => {
          const current = template();
          if (probe && !browser && current) {
            if (serverFound === undefined) {
              const view = current.createEmbeddedView({});
              view.detectChanges();
              serverFound = view.rootNodes.some(isContent);
              view.destroy();
            }
            return serverFound ? current : undefined;
          }
          return hasContent() ? current : undefined;
        })
      : undefined,
    collected: collector !== null,
  };
  if (collector) {
    inject(DestroyRef).onDestroy(collector.add(child));
  } else {
    // The content sits in a template, so the host has no nodes to project: render the template.
    const template = child.content;
    injectReactComponent(component, {
      ...options,
      props: () => {
        const own = options.props?.() ?? {};
        const content = template?.();
        return (content
          ? { children: createElement(AngularTemplate, { template: content }), ...own }
          : // The host holds only the template's anchor comment, which the bridge takes for content.
            { children: null, ...own }) as unknown as Partial<ComponentProps<C>>;
      },
    });
  }
  return child;
}

/**
 * React elements for the children of a collecting parent, to pass as its `children`. Children in
 * `ordered` (usually the parent's `contentChildren()`, in template order) come first; registered
 * children it does not contain (nested in other components) follow in registration order.
 *
 * @internal
 */
export function ɵrenderCollected(
  collector: ɵCollector,
  ordered: readonly ɵCollectedChild[] = [],
): ReactElement[] {
  const registered = collector.children();
  const children = [
    ...ordered.filter((child) => registered.includes(child)),
    ...registered.filter((child) => !ordered.includes(child)),
  ];
  return children.map((child) => {
    const template = child.content?.();
    const props = { key: child.key, ...child.props() };
    // No `children` argument without a template: it would override `props.children`.
    return template
      ? createElement(child.component, props, createElement(AngularTemplate, { template }))
      : createElement(child.component, props);
  });
}
