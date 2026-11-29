// Checks that every wrapper maps all own props of its MUI component (ADR 0007): each prop is an
// input, a model, an output, excluded by the naming rules (tools/schematics/naming.cjs) or listed
// with `@muiExclude name — reason` on the wrapper class.
// Usage: node tools/check-props.mjs   (exit 1 and a table of missing props when something is missing)
import { globSync, mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const { classifyProps } = require('./schematics/naming.cjs');
const { listDomHandlers, ownPropsOfType } = require('./schematics/props.cjs');

/** Calls whose second argument (`ɵcollectableChild`) or first argument is the React component. */
const BRIDGE_CALLS = { injectReactComponent: 0, injectReactProps: 0, ɵcollectableChild: 1 };
const SIGNAL_FACTORIES = new Set(['input', 'model', 'output']);

/**
 * @typedef {{ file: string, className: string, component: string, missing: string[], problem?: string }} PropsResult
 */

/**
 * @param {{ files: string[], tsconfig: string }} options
 * @returns {PropsResult[]}
 */
export function checkProps({ files, tsconfig }) {
  const config = ts.getParsedCommandLineOfConfigFile(
    tsconfig,
    {},
    {
      ...ts.sys,
      onUnRecoverableConfigFileDiagnostic: (diagnostic) => {
        throw new Error(ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'));
      },
    },
  );
  if (!config) throw new Error(`Cannot read ${tsconfig}`);
  const program = ts.createProgram(files, { ...config.options, noEmit: true });
  const checker = program.getTypeChecker();
  const domHandlers = listDomHandlers({ cwd: path.dirname(tsconfig) });

  /** @type {PropsResult[]} */
  const results = [];
  for (const file of files) {
    const source = program.getSourceFile(file);
    if (!source) continue;
    for (const node of source.statements) {
      if (!ts.isClassDeclaration(node) || !node.name) continue;
      const bridge = findBridgeComponent(node);
      if (!bridge) {
        if (isComponent(node) && !hasTag(node, 'muiNotWrapper')) {
          results.push({
            file,
            className: node.name.text,
            component: '?',
            missing: [],
            problem:
              'no injectReactComponent / injectReactProps / ɵcollectableChild call as a property initializer; tag the class @muiNotWrapper if it is not a wrapper',
          });
        }
        continue;
      }
      const propsType = propsTypeOf(checker, bridge);
      if (!propsType) continue;
      const own = ownPropsOfType(checker, propsType, domHandlers);
      const classification = classifyProps(own);
      const expected = [
        ...classification.inputs.map((p) => p.name),
        ...classification.models.map((p) => p.name),
        ...classification.outputs.map((p) => p.name),
      ];
      const declared = declaredNames(node);
      const excluded = muiExcludes(node);
      results.push({
        file,
        className: node.name.text,
        component: bridge.getText(),
        missing: expected.filter((name) => !declared.has(name) && !excluded.has(name)).sort(),
      });
    }
  }
  return results;
}

/** @param {ts.ClassDeclaration} node */
function isComponent(node) {
  return (ts.getDecorators(node) ?? []).some(
    (decorator) =>
      ts.isCallExpression(decorator.expression) &&
      ts.isIdentifier(decorator.expression.expression) &&
      decorator.expression.expression.text === 'Component',
  );
}

/**
 * @param {ts.ClassDeclaration} node
 * @param {string} name
 */
function hasTag(node, name) {
  return ts.getJSDocTags(node).some((tag) => tag.tagName.text === name);
}

/**
 * The React component passed to the bridge call in a property initializer of the class.
 *
 * @param {ts.ClassDeclaration} node
 * @returns {ts.Expression | undefined}
 */
function findBridgeComponent(node) {
  for (const member of node.members) {
    if (!ts.isPropertyDeclaration(member) || !member.initializer) continue;
    const call = member.initializer;
    if (!ts.isCallExpression(call) || !ts.isIdentifier(call.expression)) continue;
    const index = /** @type {Record<string, number>} */ (BRIDGE_CALLS)[call.expression.text];
    if (index !== undefined) return call.arguments[index];
  }
  return undefined;
}

/**
 * The props type of a React component: the first parameter of its last call signature (MUI's
 * `OverridableComponent` lists the `component`-prop overload first).
 *
 * @param {ts.TypeChecker} checker
 * @param {ts.Expression} component
 * @returns {ts.Type | undefined}
 */
function propsTypeOf(checker, component) {
  const signatures = checker.getTypeAtLocation(component).getCallSignatures();
  const parameter = signatures.at(-1)?.getParameters()[0];
  return parameter ? checker.getTypeOfSymbol(parameter) : undefined;
}

/**
 * Public names of the class's signal inputs, models and outputs (aliases included).
 *
 * @param {ts.ClassDeclaration} node
 * @returns {Set<string>}
 */
function declaredNames(node) {
  const names = new Set();
  for (const member of node.members) {
    if (!ts.isPropertyDeclaration(member) || !member.initializer || !ts.isIdentifier(member.name)) {
      continue;
    }
    const call = member.initializer;
    if (!ts.isCallExpression(call)) continue;
    const callee = call.expression;
    const factory = ts.isIdentifier(callee)
      ? callee.text
      : ts.isPropertyAccessExpression(callee) && ts.isIdentifier(callee.expression)
        ? callee.expression.text
        : undefined;
    if (!factory || !SIGNAL_FACTORIES.has(factory)) continue;
    names.add(aliasOf(call) ?? member.name.text);
  }
  return names;
}

/** @param {ts.CallExpression} call */
function aliasOf(call) {
  for (const argument of call.arguments) {
    if (!ts.isObjectLiteralExpression(argument)) continue;
    for (const property of argument.properties) {
      if (
        ts.isPropertyAssignment(property) &&
        ts.isIdentifier(property.name) &&
        property.name.text === 'alias' &&
        ts.isStringLiteral(property.initializer)
      ) {
        return property.initializer.text;
      }
    }
  }
  return undefined;
}

/**
 * Names listed with `@muiExclude name — reason` in the class's JSDoc.
 *
 * @param {ts.ClassDeclaration} node
 * @returns {Set<string>}
 */
function muiExcludes(node) {
  const names = new Set();
  for (const tag of ts.getJSDocTags(node)) {
    if (tag.tagName.text !== 'muiExclude') continue;
    const comment = ts.getTextOfJSDocComment(tag.comment) ?? '';
    const name = comment.trim().split(/\s/)[0];
    if (name) names.add(name);
  }
  return names;
}

/** Wrapper sources of every entry point of the library. */
function libraryFiles(root) {
  return globSync('projects/ngx-mui-material/**/src/**/*.ts', {
    cwd: root,
    exclude: (file) => /\.spec\.ts$|public-api\.ts$/.test(file),
  }).map((file) => path.join(root, file));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const results = checkProps({
    files: libraryFiles(root),
    tsconfig: path.join(root, 'projects/ngx-mui-material/tsconfig.lib.json'),
  });
  const failing = results.filter((result) => result.missing.length > 0 || result.problem);
  const report = [
    '# MUI prop coverage',
    '',
    '| Wrapper | Component | Missing props |',
    '| --- | --- | --- |',
    ...results.map(
      (r) => `| ${r.className} | ${r.component} | ${r.problem ?? (r.missing.join(', ') || '—')} |`,
    ),
    '',
  ].join('\n');
  mkdirSync(path.join(root, 'dist/reports'), { recursive: true });
  writeFileSync(path.join(root, 'dist/reports/api-coverage.md'), report);
  console.log(`check:props: ${results.length} wrapper(s), ${failing.length} failing.`);
  for (const result of failing) {
    console.error(
      `${path.relative(root, result.file)}: ${result.className} (${result.component}) ${result.problem ?? `misses ${result.missing.join(', ')}`}`,
    );
  }
  process.exit(failing.length > 0 ? 1 : 0);
}
