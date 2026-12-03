import { PLATFORM_ID, type OutputRef, type Signal, type Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { MuiFeature } from 'ngx-mui-material';
import { renderWrapper, type RenderWrapperOptions } from './render';

/** Configuration of {@link describeWrapperContract}. */
export interface WrapperContract<T> {
  /** The wrapper component. */
  readonly wrapper: Type<T>;
  /** CSS selector of the MUI root element, e.g. `'.MuiButton-root'`. */
  readonly root: string;
  /**
   * CSS selector of the element that receives DOM attributes (`id`, `aria-label` …), when it is not
   * the root (e.g. the `<input>` of a text field).
   */
  readonly domTarget?: string;
  /** CSS selector of the element that receives `aria-label`, when it is not the `domTarget` (the tab list of `Tabs`). */
  readonly ariaLabelTarget?: string;
  /** Skip the DOM attribute check: the component hands `id` and `aria-label` to elements of its own (`SpeedDialAction`'s tooltip). */
  readonly skipDomAttributes?: boolean;
  /** Inputs required for the wrapper to render, set before every test. */
  readonly required?: Readonly<Record<string, unknown>>;
  /** Inputs to check, each with two different values: both must reach React in place. */
  readonly inputs: Readonly<Record<string, readonly [unknown, unknown]>>;
  /** Outputs to check: a function that makes MUI call the callback. */
  readonly outputs?: Readonly<Record<string, (root: HTMLElement) => void>>;
  /** Text content to project (for wrappers with `children`). */
  readonly content?: string;
  /** Features of `provideMui()` the component needs, such as `withDatePickers()`. */
  readonly features?: readonly MuiFeature[];
  /** Skip the native `click` check (components without a clickable root). */
  readonly noClick?: boolean;
}

type Bridge = { props?: Signal<Record<string, unknown>> } | undefined;

function props(instance: unknown): Record<string, unknown> {
  // `react` for wrappers that mount themselves, `child` for children a parent can collect.
  const { react, child } = instance as { react?: Bridge; child?: Bridge };
  const bridge = react?.props ?? child?.props;
  if (!bridge) throw new Error('The wrapper must expose its bridge as `react` or `child`.');
  return bridge();
}

function rootOf(host: HTMLElement, selector: string): HTMLElement {
  const root = host.querySelector<HTMLElement>(selector);
  if (!root) throw new Error(`No element "${selector}" rendered by the wrapper.`);
  return root;
}

/**
 * The tests every wrapper must pass (PLAN §1.9): MUI renders; inputs update props in place; outputs
 * emit; native `(click)` reaches the host once; DOM attributes move to the MUI element; destroy
 * unmounts; the server platform does not fail.
 */
export function describeWrapperContract<T>(contract: WrapperContract<T>): void {
  const base: RenderWrapperOptions = {
    inputs: contract.required,
    content: contract.content,
    features: contract.features,
  };

  describe(`${contract.wrapper.name} contract`, () => {
    afterEach(() => TestBed.resetTestingModule());

    it('renders the MUI component', async () => {
      const { host } = await renderWrapper(contract.wrapper, base);
      expect(host.querySelector(contract.root)).not.toBeNull();
      expect(host.textContent).toContain(contract.content ?? '');
    });

    for (const [name, [first, second]] of Object.entries(contract.inputs)) {
      it(`passes input "${name}" to React and updates it in place`, async () => {
        const rendered = await renderWrapper(contract.wrapper, base);
        await rendered.setInput(name, first);
        expect(props(rendered.instance)[name]).toEqual(first);
        const before = rootOf(rendered.host, contract.root);

        await rendered.setInput(name, second);

        expect(props(rendered.instance)[name]).toEqual(second);
        expect(rootOf(rendered.host, contract.root)).toBe(before);
      });
    }

    for (const [name, trigger] of Object.entries(contract.outputs ?? {})) {
      it(`emits output "${name}"`, async () => {
        const { host, instance } = await renderWrapper(contract.wrapper, base);
        const output = (instance as Record<string, OutputRef<unknown>>)[name];
        if (!output?.subscribe) throw new Error(`"${name}" is not an output.`);
        const emitted: unknown[] = [];
        output.subscribe((value) => emitted.push(value));

        trigger(rootOf(host, contract.root));

        expect(emitted).toHaveLength(1);
      });
    }

    if (!contract.noClick) {
      it('lets a native (click) on the host fire once', async () => {
        const { host } = await renderWrapper(contract.wrapper, base);
        const clicks = vi.fn();
        host.addEventListener('click', clicks);
        rootOf(host, contract.root).click();
        expect(clicks).toHaveBeenCalledTimes(1);
      });
    }

    it.skipIf(contract.skipDomAttributes)('moves DOM attributes to the MUI element', async () => {
      const rendered = await renderWrapper(contract.wrapper, base);
      await rendered.setInput('id', 'contract-id');
      await rendered.setInput('aria-label', 'Contract label');
      const target = rootOf(rendered.host, contract.domTarget ?? contract.root);
      const labelled = rootOf(
        rendered.host,
        contract.ariaLabelTarget ?? contract.domTarget ?? contract.root,
      );

      expect(target.id).toBe('contract-id');
      expect(labelled.getAttribute('aria-label')).toBe('Contract label');
      expect(rendered.host.hasAttribute('id')).toBe(false);
      expect(document.querySelectorAll('#contract-id')).toHaveLength(1);
    });

    it('unmounts the MUI component when destroyed', async () => {
      const rendered = await renderWrapper(contract.wrapper, base);
      await rendered.destroy();
      expect(rendered.host.querySelector(contract.root)).toBeNull();
    });

    it('does not fail on the server platform', async () => {
      TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'server' }] });
      const { host } = await renderWrapper(contract.wrapper, base);
      expect(host.querySelector(contract.root)).toBeNull();
    });
  });
}
