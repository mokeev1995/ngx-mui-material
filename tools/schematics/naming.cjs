// @ts-check
'use strict';
/**
 * How MUI props become Angular inputs, models and outputs (PLAN §1.4, ADR 0002 and 0007). The only
 * source of these rules: used by the `wrapper` schematic and `tools/check-props.mjs`.
 */
const { getNativeEventNames } = require('@angular-eslint/utils');

/** @typedef {import('./props.cjs').OwnProp} OwnProp */

/**
 * Output names for callbacks whose natural name is a DOM event name (R3) or would clash with an
 * input of the same name (`open`).
 */
const RENAMES = Object.freeze({
  close: 'closed',
  open: 'opened',
  change: 'changed',
  select: 'selected',
  toggle: 'toggled',
  input: 'inputChanged',
  submit: 'submitted',
  scroll: 'scrolled',
  load: 'loaded',
  error: 'errored',
  reset: 'cleared',
  cancel: 'cancelled',
  // Transition callbacks: `enter` and `exit` are also transition inputs.
  enter: 'enterStart',
  exit: 'exitStart',
  // Data Grid: the `resize` event of the viewport.
  resize: 'resized',
});

const NATIVE_EVENTS = getNativeEventNames();

/**
 * Value props that pair with a plain `onChange` (R2), in order of preference: `checked` first,
 * because checkboxes also have a `value` (the submitted form value).
 */
const VALUE_PROPS = ['checked', 'value', 'expanded', 'page'];

/** Controlled pairs whose callback is not named `on<Prop>Change` (R1). */
const PAIRS = Object.freeze({
  inputValue: 'onInputChange',
  highlightedItem: 'onHighlightChange',
  activeConversationId: 'onActiveConversationChange',
});

/** Props passed by `MUI_DOM_ATTRIBUTES` instead of inputs. */
const DOM_ATTRIBUTES = new Set(['id', 'tabIndex', 'role', 'title']);

/** Names of a callback's first parameter when it is the event. */
const EVENT_PARAMS = new Set(['event', 'e', '_event', 'ev']);

/**
 * @typedef {'ɵsecondArgument' | 'ɵtargetValue' | 'ɵtargetChecked' | null} ValueMap
 * @typedef {{ name: string, type: string }} Input
 * @typedef {{ name: string, type: string, callback: string, map: ValueMap }} Model
 * @typedef {{ name: string, callback: string, map: ValueMap, arity: number }} Output
 * @typedef {{ name: string, reason: string }} Excluded
 * @typedef {{ inputs: Input[], models: Model[], outputs: Output[], excluded: Excluded[], content: boolean }} Classification
 */

/** @param {string} text */
const lowerFirst = (text) => text.charAt(0).toLowerCase() + text.slice(1);

/**
 * Angular output name of a MUI callback prop: `onFooBar` → `fooBar` (R4), renamed when the name is
 * a DOM event or would clash with an input (R3).
 *
 * @param {string} callback
 * @returns {string}
 */
function outputName(callback) {
  const base = lowerFirst(callback.replace(/^on/, ''));
  const renamed = /** @type {Record<string, string>} */ (RENAMES)[base];
  if (renamed) return renamed;
  if (NATIVE_EVENTS.has(base.toLowerCase())) {
    throw new Error(
      `naming.cjs: no Angular name for the native event "${base}" (callback ${callback}); add it to RENAMES.`,
    );
  }
  return base;
}

/**
 * Emitted value of a callback (R5): the second argument when the first is the event, else the first.
 *
 * @param {string[]} params
 * @returns {ValueMap}
 */
function significantArgument(params) {
  return params.length >= 2 && EVENT_PARAMS.has(params[0] ?? '') ? 'ɵsecondArgument' : null;
}

/** @param {OwnProp} prop */
function isRef(prop) {
  // MUI ref types expand to callback refs: `(instance: T | null) => void | …`.
  const callbackRef = prop.callback?.params.length === 1 && prop.callback.params[0] === 'instance';
  return (
    prop.name === 'ref' || /Ref$/.test(prop.name) || callbackRef || /\bRefObject</.test(prop.type)
  );
}

/**
 * Classifies a component's own props.
 *
 * @param {OwnProp[]} props
 * @returns {Classification}
 */
function classifyProps(props) {
  const byName = new Map(props.map((prop) => [prop.name, prop]));
  /** @type {Classification} */
  const result = { inputs: [], models: [], outputs: [], excluded: [], content: false };
  const handled = new Set();

  // R1: `x` + `onXChange` (or a known irregular pair) → model x.
  const pairedValue = new Map(Object.entries(PAIRS).map(([value, callback]) => [callback, value]));
  for (const prop of props) {
    const match = /^on([A-Z]\w*)Change$/.exec(prop.name);
    const valueName = pairedValue.get(prop.name) ?? (match?.[1] ? lowerFirst(match[1]) : undefined);
    const value = valueName ? byName.get(valueName) : undefined;
    if (!prop.callback || !value || value.callback) continue;
    result.models.push({
      name: value.name,
      type: value.type,
      callback: prop.name,
      map: significantArgument(prop.callback.params),
    });
    handled.add(prop.name).add(value.name);
  }

  // R2: a value prop + plain `onChange` → model.
  const onChange = byName.get('onChange');
  const valueProp = VALUE_PROPS.map((name) => byName.get(name)).find(
    (prop) => prop && !prop.callback && !handled.has(prop.name),
  );
  if (onChange?.callback && valueProp && !handled.has('onChange')) {
    const params = onChange.callback.params;
    result.models.push({
      name: valueProp.name,
      type: valueProp.type,
      callback: 'onChange',
      map:
        params.length >= 2
          ? significantArgument(params)
          : valueProp.name === 'checked'
            ? 'ɵtargetChecked'
            : 'ɵtargetValue',
    });
    handled.add('onChange').add(valueProp.name);
  }

  const models = new Set(result.models.map((model) => model.name));
  for (const prop of props) {
    if (handled.has(prop.name)) continue;
    const exclude = (/** @type {string} */ reason) =>
      result.excluded.push({ name: prop.name, reason });

    if (prop.name === 'children') {
      result.content = true;
    } else if (prop.name === 'key') {
      exclude('React key');
    } else if (isRef(prop)) {
      exclude('ref: use the bridge ref or a dedicated helper');
    } else if (DOM_ATTRIBUTES.has(prop.name) || prop.name.startsWith('aria-')) {
      exclude('DOM attribute: MUI_DOM_ATTRIBUTES');
    } else if (prop.name === 'style') {
      exclude('inline style: [muiProps]');
    } else if (/^default[A-Z]/.test(prop.name) && models.has(lowerFirst(prop.name.slice(7)))) {
      exclude(`uncontrolled default of the "${lowerFirst(prop.name.slice(7))}" model`);
    } else if (prop.callback && /^on[A-Z]/.test(prop.name)) {
      const base = lowerFirst(prop.name.slice(2));
      const nativeName =
        NATIVE_EVENTS.has(base.toLowerCase()) &&
        !(base in RENAMES) &&
        EVENT_PARAMS.has(prop.callback.params[0] ?? '');
      if ((prop.domHandler && prop.callback.params.length <= 1) || nativeName) {
        exclude(`native DOM event: bind (${base.toLowerCase()}) on the host`);
      } else {
        result.outputs.push({
          name: outputName(prop.name),
          callback: prop.name,
          map: significantArgument(prop.callback.params),
          arity: prop.callback.params.length,
        });
      }
    } else {
      result.inputs.push({ name: prop.name, type: prop.type });
    }
  }
  const members = new Set([...result.inputs, ...result.models].map((member) => member.name));
  for (const output of result.outputs) {
    if (members.has(output.name)) {
      throw new Error(
        `naming.cjs: output "${output.name}" clashes with the input of the same name (callback ${output.callback}); add it to RENAMES.`,
      );
    }
  }
  return result;
}

module.exports = { PAIRS, RENAMES, classifyProps, outputName };
