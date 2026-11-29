import { HostTree } from '@angular-devkit/schematics';
import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, describe, expect, it } from 'vitest';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const collection = path.join(root, 'tools/schematics/collection.json');
const runner = new SchematicTestRunner('ngx-mui-material-tools', collection);

const LIBRARY = 'projects/ngx-mui-material';
const DIR = `${LIBRARY}/material/src`;

function workspace() {
  const tree = new HostTree();
  tree.create(
    `${DIR}/public-api.ts`,
    '/*\n * Public API Surface of ngx-mui-material/material\n */\n',
  );
  return tree;
}

async function generate(options, tree = workspace()) {
  return runner.runSchematic('wrapper', { entry: 'material', ...options }, tree);
}

describe('wrapper schematic: --spec-only', () => {
  it('creates only the spec, with the wrapper contract, importing the wrapper that does not exist yet', async () => {
    const tree = await generate({ name: 'button', react: 'Button', specOnly: true });
    const spec = tree.readText(`${DIR}/button/button.spec.ts`);
    expect(tree.exists(`${DIR}/button/button.ts`)).toBe(false);
    expect(spec).toContain("import { MuiButton } from './button';");
    expect(spec).toContain('describeWrapperContract({');
    expect(spec).toContain("root: '.MuiButton-root'");
    expect(spec).toContain("content: 'Content'");
    expect(spec).toContain('it.todo(');
  });

  it('adds the form contract with host components for form controls', async () => {
    const tree = await generate({
      name: 'text-field',
      react: 'TextField',
      formControl: 'value',
      specOnly: true,
    });
    const spec = tree.readText(`${DIR}/text-field/text-field.spec.ts`);
    expect(spec).toContain('describeFormControlContract<Value>({');
    expect(spec).toContain('[formControl]="control"');
    expect(spec).toContain('[(ngModel)]="value"');
    expect(spec).toContain('[formField]="form.field"');
    expect(spec).toContain("throw new Error('TODO");
  });
});

describe('wrapper schematic: wrapper', () => {
  it('maps own props to inputs, keeps DOM events native and exports the class', async () => {
    const tree = await generate({ name: 'button', react: 'Button' });
    const wrapper = tree.readText(`${DIR}/button/button.ts`);
    expect(wrapper).toContain("selector: 'mui-button'");
    expect(wrapper).toContain("template: '<ng-content />'");
    expect(wrapper).toContain('hostDirectives: [MUI_DOM_ATTRIBUTES]');
    expect(wrapper).toContain("readonly variant = input<ButtonProps['variant']>();");
    expect(wrapper).toContain("readonly startIcon = input<ButtonProps['startIcon']>();");
    expect(wrapper).toContain('readonly focusVisible = output<');
    expect(wrapper).not.toContain('onClick');
    expect(wrapper).toContain(' * @muiExclude action — ref');
    expect(wrapper).toContain(' * @see https://mui.com/material-ui/react-button/');
    expect(tree.readText(`${DIR}/public-api.ts`)).toContain(
      "export { MuiButton } from './button/button';",
    );
  });

  it('does not overwrite an existing spec', async () => {
    const tree = workspace();
    tree.create(`${DIR}/button/button.spec.ts`, '// written by hand\n');
    const result = await generate({ name: 'button', react: 'Button' }, tree);
    expect(result.readText(`${DIR}/button/button.spec.ts`)).toBe('// written by hand\n');
  });

  it('R2: value model mapped from onChange(event, value); outputs with their emitted argument', async () => {
    const wrapper = (await generate({ name: 'slider', react: 'Slider' })).readText(
      `${DIR}/slider/slider.ts`,
    );
    expect(wrapper).toContain("readonly value = model<SliderProps['value']>();");
    expect(wrapper).toContain("valueChange: { prop: 'onChange', map: ɵsecondArgument }");
    expect(wrapper).toContain(
      "changeCommitted: { prop: 'onChangeCommitted', map: ɵsecondArgument }",
    );
    expect(wrapper).toContain("template: ''");
  });

  it('R3: renamed outputs map to their MUI callback', async () => {
    const wrapper = (await generate({ name: 'dialog', react: 'Dialog' })).readText(
      `${DIR}/dialog/dialog.ts`,
    );
    expect(wrapper).toContain(
      "readonly closed = output<Parameters<NonNullable<DialogProps['onClose']>>[1]>();",
    );
    expect(wrapper).toContain("closed: { prop: 'onClose', map: ɵsecondArgument }");
  });

  it('form controls get the form binding, the Signal Forms contract and the field state', async () => {
    const wrapper = (
      await generate({ name: 'text-field', react: 'TextField', formControl: 'value' })
    ).readText(`${DIR}/text-field/text-field.ts`);
    expect(wrapper).toContain('hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding]');
    expect(wrapper).toContain('providers: [provideMuiValueHost(() => MuiTextField)]');
    expect(wrapper).toContain('implements FormValueControl<');
    expect(wrapper).toContain('readonly touched = input(false);');
    expect(wrapper).toContain('readonly touch = output();');
    expect(wrapper).toContain("touch: 'onBlur'");
    expect(wrapper).toContain('private readonly field = injectMuiFieldState(this);');
    expect(wrapper).toContain('error: this.field.error()');
  });

  it('form controls pass form props only when MUI has them, and keep the others out of React', async () => {
    const wrapper = (
      await generate({ name: 'slider', react: 'Slider', formControl: 'value' })
    ).readText(`${DIR}/slider/slider.ts`);
    expect(wrapper).toContain('readonly required = input(false);');
    expect(wrapper).not.toContain('required: this.field.required()');
    expect(wrapper).toContain('disabled: this.field.disabled()');
    expect(wrapper).toMatch(/exclude: \[[^\]]*'required'/);
  });

  it('appends the export on its own line when public-api.ts has no trailing newline', async () => {
    const tree = new HostTree();
    tree.create(`${DIR}/public-api.ts`, "export { MuiChip } from './chip/chip';");
    const result = await generate({ name: 'button', react: 'Button' }, tree);
    expect(result.readText(`${DIR}/public-api.ts`)).toBe(
      "export { MuiChip } from './chip/chip';\nexport { MuiButton } from './button/button';\n",
    );
  });

  it('collecting parents provide a collector; collected children register with it', async () => {
    let tree = await generate({ name: 'tabs', react: 'Tabs', collector: true });
    tree = await generate({ name: 'tab', react: 'Tab', collectedBy: 'tabs' }, tree);
    const parent = tree.readText(`${DIR}/tabs/tabs.ts`);
    const child = tree.readText(`${DIR}/tab/tab.ts`);
    expect(parent).toContain("export const TABS_COLLECTOR = ɵcreateCollector('tabs');");
    expect(parent).toContain('providers: [ɵprovideCollector(TABS_COLLECTOR)]');
    expect(parent).toContain('ɵrenderCollected(this.collector)');
    expect(child).toContain("import { TABS_COLLECTOR } from '../tabs/tabs';");
    expect(child).toContain('readonly child = ɵcollectableChild(TABS_COLLECTOR, Tab, {');
    expect(child).toContain("template: '<ng-template #content><ng-content /></ng-template>'");
  });
});

describe('wrapper schematic: generated code type-checks against MUI', () => {
  const out = path.join(root, '.tmp/wrapper-schematic');
  afterAll(() => rmSync(out, { recursive: true, force: true }));

  it('Button, Slider, Dialog, TextField and Rating (form controls), Tabs + Tab (collector)', async () => {
    let tree = workspace();
    for (const options of [
      { name: 'button', react: 'Button' },
      { name: 'slider', react: 'Slider' },
      { name: 'dialog', react: 'Dialog' },
      { name: 'text-field', react: 'TextField', formControl: 'value' },
      { name: 'rating', react: 'Rating', formControl: 'value' },
      { name: 'tabs', react: 'Tabs', collector: true },
      { name: 'tab', react: 'Tab', collectedBy: 'tabs' },
    ]) {
      tree = await generate(options, tree);
    }
    rmSync(out, { recursive: true, force: true });
    const files = [];
    tree.visit((file) => {
      if (!file.endsWith('.ts') || file.endsWith('.spec.ts')) return;
      const target = path.join(out, file);
      mkdirSync(path.dirname(target), { recursive: true });
      writeFileSync(target, tree.readText(file));
      files.push(target);
    });
    const tsconfig = path.join(out, 'tsconfig.json');
    writeFileSync(
      tsconfig,
      JSON.stringify({
        extends: path.join(root, 'tsconfig.json'),
        compilerOptions: { noEmit: true },
        files,
      }),
    );
    let output = '';
    try {
      execFileSync(
        process.execPath,
        [path.join(root, 'node_modules/typescript/bin/tsc'), '-p', tsconfig],
        {
          stdio: 'pipe',
          encoding: 'utf8',
        },
      );
    } catch (error) {
      output = String(error.stdout ?? error);
    }
    expect(output).toBe('');
  }, 120_000);
});
