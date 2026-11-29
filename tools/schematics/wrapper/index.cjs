// @ts-check
'use strict';
const { classifyProps } = require('../naming.cjs');
const { listOwnProps } = require('../props.cjs');

/**
 * @typedef {import('@angular-devkit/schematics').Tree} Tree
 * @typedef {import('../naming.cjs').Classification} Classification
 * @typedef {{
 *   entry: string, name: string, react: string, from?: string, named?: boolean, props?: string,
 *   root?: string, docs?: string, formControl?: 'value' | 'checked', collector?: boolean,
 *   collectedBy?: string, specOnly?: boolean,
 * }} WrapperOptions
 */

const LIBRARY = 'projects/ngx-mui-material';

/** Inputs of the Signal Forms contract (`FormUiControl`) that controls declare. */
const FORM_INPUTS = [
  ['touched', 'input(false)'],
  ['dirty', 'input(false)'],
  ['invalid', 'input(false)'],
  ['pending', 'input(false)'],
  ['readonly', 'input(false)'],
  ['errors', 'input<readonly ValidationError.WithOptionalFieldTree[]>([])'],
];
/** Own MUI props a control declares with a default, as the Signal Forms contract requires. */
const FORM_DEFAULTS = { disabled: 'input(false)', required: 'input(false)', name: "input('')" };

/** @param {string} name */
const pascal = (name) => name.replace(/(^|-)([a-z0-9])/g, (_m, _d, c) => c.toUpperCase());
/** @param {string} name */
const constant = (name) => name.replace(/-/g, '_').toUpperCase();

/** @param {WrapperOptions} o */
function resolve(o) {
  const className = `Mui${o.react}`;
  return {
    ...o,
    className,
    selector: `mui-${o.name}`,
    from: o.from ?? `@mui/material/${o.react}`,
    propsType: o.props ?? `${o.react}Props`,
    propsName: (o.props ?? `${o.react}Props`).split('<')[0]?.trim() ?? `${o.react}Props`,
    root: o.root ?? `.Mui${o.react}-root`,
    docs:
      o.docs ??
      (o.entry === 'material' ? `https://mui.com/material-ui/react-${o.name}/` : undefined),
    dir: `${LIBRARY}/${o.entry}/src/${o.name}`,
  };
}

/**
 * Generates a wrapper of a MUI component (PLAN §1.3–1.6): the spec first (`--spec-only`, red), then
 * the wrapper with every own MUI prop mapped by `naming.cjs`, exported from the entry point. An
 * existing spec is never overwritten.
 *
 * @param {WrapperOptions} options
 */
function wrapper(options) {
  return (/** @type {Tree} */ tree) => {
    const o = resolve(options);
    const props = listOwnProps({ module: o.from, type: o.propsType });
    const classification = classifyProps(props);
    const specPath = `${o.dir}/${o.name}.spec.ts`;
    if (!tree.exists(specPath)) tree.create(specPath, spec(o, classification));
    if (o.specOnly) return tree;

    tree.create(`${o.dir}/${o.name}.ts`, source(o, classification));
    const api = `${LIBRARY}/${o.entry}/src/public-api.ts`;
    const line = `export { ${o.className} } from './${o.name}/${o.name}';\n`;
    const current = tree.exists(api) ? tree.readText(api) : '';
    if (!current.includes(line)) {
      const separator = current === '' || current.endsWith('\n') ? '' : '\n';
      if (tree.exists(api)) tree.overwrite(api, current + separator + line);
      else tree.create(api, line);
    }
    return tree;
  };
}

/**
 * @param {ReturnType<typeof resolve>} o
 * @param {Classification} c
 */
function source(o, c) {
  const P = o.propsName;
  const form = o.formControl;
  const outputs = [];
  const members = [];
  const coreImports = new Set(['MUI_DOM_ATTRIBUTES']);
  const angularImports = new Set(['ChangeDetectionStrategy', 'Component']);
  const declared = new Set();

  for (const input of c.inputs) {
    const fallback = form
      ? /** @type {Record<string, string>} */ (FORM_DEFAULTS)[input.name]
      : undefined;
    angularImports.add('input');
    declared.add(input.name);
    members.push(`  /** MUI \`${input.name}\` prop. */`);
    members.push(`  readonly ${input.name} = ${fallback ?? `input<${P}['${input.name}']>()`};`);
  }
  for (const model of c.models) {
    angularImports.add('model');
    declared.add(model.name);
    members.push(`  /** MUI \`${model.name}\`, two-way: \`[(${model.name})]\`. */`);
    members.push(`  readonly ${model.name} = model<${P}['${model.name}']>();`);
    const defaultProp = `on${model.name.charAt(0).toUpperCase()}${model.name.slice(1)}Change`;
    if (model.map) {
      coreImports.add(model.map);
      outputs.push(`      ${model.name}Change: { prop: '${model.callback}', map: ${model.map} },`);
    } else if (model.callback !== defaultProp) {
      outputs.push(`      ${model.name}Change: '${model.callback}',`);
    }
  }
  for (const output of c.outputs) {
    angularImports.add('output');
    const argument = output.map === 'ɵsecondArgument' ? 1 : 0;
    members.push(`  /** MUI \`${output.callback}\`. */`);
    members.push(
      output.arity === 0
        ? `  readonly ${output.name} = output();`
        : `  readonly ${output.name} = output<Parameters<NonNullable<${P}['${output.callback}']>>[${argument}]>();`,
    );
    const defaultProp = `on${output.name.charAt(0).toUpperCase()}${output.name.slice(1)}`;
    if (output.map) {
      coreImports.add(output.map);
      outputs.push(`      ${output.name}: { prop: '${output.callback}', map: ${output.map} },`);
    } else if (output.callback !== defaultProp) {
      outputs.push(`      ${output.name}: '${output.callback}',`);
    }
  }

  const hostDirectives = ['MUI_DOM_ATTRIBUTES'];
  const providers = [];
  const exclude = [];
  let propsOption = '';
  let implementsClause = '';
  const extraImports = [];
  if (form) {
    coreImports.add('MuiFormControlBinding').add('provideMuiValueHost').add('injectMuiFieldState');
    hostDirectives.push('MuiFormControlBinding');
    providers.push(`provideMuiValueHost(() => ${o.className})`);
    angularImports.add('input').add('output');
    extraImports.push(
      form === 'checked'
        ? "import type { FormCheckboxControl, ValidationError } from '@angular/forms/signals';"
        : "import type { FormValueControl, ValidationError } from '@angular/forms/signals';",
    );
    implementsClause =
      form === 'checked'
        ? ' implements FormCheckboxControl'
        : ` implements FormValueControl<${P}['value']>`;
    members.push('', '  // Signal Forms contract (set by [formField]; PLAN §1.6)');
    for (const [name, init] of FORM_INPUTS) {
      if (declared.has(name)) continue;
      members.push(`  readonly ${name} = ${init};`);
      exclude.push(name);
    }
    for (const [name, init] of Object.entries(FORM_DEFAULTS)) {
      if (declared.has(name) || name === 'name') continue;
      // Part of the form contract, but not a prop of this MUI component: keep it out of React.
      members.push(`  readonly ${name} = ${init};`);
      exclude.push(name);
    }
    members.push(
      '  readonly touch = output();',
      '',
      '  private readonly field = injectMuiFieldState(this);',
    );
    outputs.push("      touch: 'onBlur',");
    const own = new Set([...c.inputs, ...c.models].map((prop) => prop.name));
    const fieldProps = [
      ...(own.has('disabled') ? ['disabled: this.field.disabled(),'] : []),
      ...(own.has('required') ? ['required: this.field.required(),'] : []),
      ...(own.has('error') ? ['error: this.field.error(),'] : []),
      ...(own.has('helperText') ? ['helperText: this.field.helperText(),'] : []),
    ];
    propsOption = `    props: () => ({\n${fieldProps.map((p) => `      ${p}`).join('\n')}\n    }),\n`;
  }

  if (o.collector) {
    coreImports
      .add('ɵcreateCollector')
      .add('ɵprovideCollector')
      .add('ɵinjectCollector')
      .add('ɵrenderCollected');
    providers.push(`ɵprovideCollector(${constant(o.name)}_COLLECTOR)`);
    members.push(
      '',
      `  private readonly collector = ɵinjectCollector(${constant(o.name)}_COLLECTOR);`,
    );
    propsOption =
      '    // TODO: pass the contentChildren() of the child wrappers as the second argument (template order).\n' +
      '    props: () => ({ children: ɵrenderCollected(this.collector) }),\n';
  }

  const hasContent = c.content && !o.collector;
  const template = o.collectedBy
    ? "'<ng-template #content><ng-content /></ng-template>'"
    : hasContent
      ? "'<ng-content />'"
      : "''";
  if (o.collectedBy) {
    coreImports.add('ɵcollectableChild');
    angularImports.add('TemplateRef').add('viewChild');
    members.push('', "  private readonly content = viewChild<TemplateRef<unknown>>('content');");
  }

  const optionLines = [
    ...(exclude.length ? [`    exclude: [${exclude.map((e) => `'${e}'`).join(', ')}],`] : []),
    ...(outputs.length ? ['    outputs: {', ...outputs, '    },'] : []),
    ...(o.collectedBy ? ['    content: () => this.content(),'] : []),
    ...(propsOption ? [propsOption.trimEnd()] : []),
  ];
  const options = optionLines.length ? `, {\n${optionLines.join('\n')}\n  }` : '';
  const bridge = o.collectedBy
    ? `  readonly child = ɵcollectableChild(${constant(o.collectedBy)}_COLLECTOR, ${o.react}${options});`
    : `  readonly react = injectReactComponent(${o.react}${options});`;

  const imports = [
    `import { ${[...angularImports].sort().join(', ')} } from '@angular/core';`,
    ...extraImports,
    o.named
      ? `import { ${o.react}, type ${P} } from '${o.from}';`
      : `import ${o.react}, { type ${P} } from '${o.from}';`,
    `import { ${[...coreImports].sort().join(', ')} } from 'ngx-mui-material';`,
    ...(o.collectedBy ? [] : ["import { injectReactComponent } from 'ngx-react-interop';"]),
    ...(o.collectedBy
      ? [
          `import { ${constant(o.collectedBy)}_COLLECTOR } from '../${o.collectedBy}/${o.collectedBy}';`,
        ]
      : []),
  ];

  const excluded = c.excluded.map((e) => ` * @muiExclude ${e.name} — ${e.reason}`);
  const docs = [
    '/**',
    ` * MUI \`${o.react}\`.`,
    ...(o.docs ? [' *', ` * @see ${o.docs}`] : []),
    ...(excluded.length ? [' *', ...excluded] : []),
    ' */',
  ];
  const decorator = [
    '@Component({',
    `  selector: '${o.selector}',`,
    `  template: ${template},`,
    "  host: { style: 'display: contents' },",
    `  hostDirectives: [${hostDirectives.join(', ')}],`,
    ...(providers.length ? [`  providers: [${providers.join(', ')}],`] : []),
    '  changeDetection: ChangeDetectionStrategy.OnPush,',
    '})',
  ];
  const collectorToken = o.collector
    ? [
        `/** Children of \`${o.selector}\` register with this collector (ADR 0004). */`,
        `export const ${constant(o.name)}_COLLECTOR = ɵcreateCollector('${o.name}');`,
        '',
      ]
    : [];
  return [
    ...imports,
    '',
    ...collectorToken,
    ...docs,
    ...decorator,
    `export class ${o.className}${implementsClause} {`,
    ...members,
    '',
    bridge,
    '}',
    '',
  ].join('\n');
}

/**
 * @param {ReturnType<typeof resolve>} o
 * @param {Classification} c
 */
function spec(o, c) {
  const content = c.content && !o.collector && !o.collectedBy;
  const lines = [
    "import { describeWrapperContract } from '../../../test/contract';",
    `import { ${o.className} } from './${o.name}';`,
    '',
    'describeWrapperContract({',
    `  wrapper: ${o.className},`,
    `  root: '${o.root}',`,
    '  // TODO: two different values for each input worth checking.',
    '  inputs: {},',
    ...(content ? ["  content: 'Content',"] : []),
    '});',
    '',
    `describe('${o.className}', () => {`,
    "  it.todo('behaviors specific to this component (PLAN, stage notes)');",
    '});',
    '',
  ];
  if (!o.formControl) return lines.join('\n');

  const v = o.formControl;
  const selector = o.selector;
  const head = [
    "import { ChangeDetectionStrategy, Component, signal } from '@angular/core';",
    "import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';",
    "import { FormField, form, required } from '@angular/forms/signals';",
    "import { describeFormControlContract } from '../../../test/forms-contract';",
  ];
  const host = (name, imports, template, body) => [
    '@Component({',
    `  imports: [${o.className}${imports ? `, ${imports}` : ''}],`,
    `  template: \`${template}\`,`,
    '  changeDetection: ChangeDetectionStrategy.OnPush,',
    '})',
    `class ${name} {`,
    body,
    '}',
    '',
  ];
  const two = v === 'checked' ? '[(checked)]' : '[(value)]';
  return [
    ...head,
    ...lines,
    '// TODO: replace the values and the DOM helpers; the hosts bind the control in every way.',
    'type Value = unknown;',
    "const values: [Value, Value] = ['TODO', 'TODO'];",
    '',
    ...host(
      'Plain',
      '',
      `<${selector} ${two}="value" />`,
      '  readonly value = signal<Value>(values[0]);',
    ),
    ...host(
      'Reactive',
      'ReactiveFormsModule',
      `<${selector} [formControl]="control" />`,
      '  readonly control = new FormControl<Value>(values[0], { nonNullable: true, validators: Validators.required });',
    ),
    ...host(
      'NgModel',
      'FormsModule',
      `<${selector} [(ngModel)]="value" name="value" />`,
      '  value: Value = values[0];',
    ),
    ...host(
      'SignalForms',
      'FormField',
      `<${selector} [formField]="form.field" />`,
      '  readonly model = signal<{ field: Value }>({ field: values[0] });\n  readonly form = form(this.model, (path) => required(path.field));',
    ),
    'describeFormControlContract<Value>({',
    `  name: '${o.className}',`,
    '  hosts: { plain: Plain, reactive: Reactive, ngModel: NgModel, signalForms: SignalForms },',
    '  values,',
    "  empty: 'TODO',",
    "  read: () => { throw new Error('TODO: read the value from the MUI DOM'); },",
    "  write: () => { throw new Error('TODO: change the value as a user would'); },",
    "  blur: () => { throw new Error('TODO: leave the control'); },",
    "  isDisabled: () => { throw new Error('TODO: is the MUI control disabled?'); },",
    "  hasError: () => { throw new Error('TODO: does the MUI control show an error?'); },",
    '});',
    '',
  ].join('\n');
}

module.exports = { wrapper };
