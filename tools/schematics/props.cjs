// @ts-check
'use strict';
/**
 * Lists the props a MUI component declares itself (ADR 0007): properties of its props type whose
 * declaration lives in `@mui/*`, without the DOM attributes inherited from `@types/react`.
 * Shared by the `wrapper` schematic and `tools/check-props.mjs`.
 */
const path = require('node:path');
const ts = require('typescript');

/**
 * @typedef {object} OwnProp
 * @property {string} name Prop name.
 * @property {string} type Type text (non-nullable).
 * @property {{ params: string[] } | null} callback Parameter names when the prop is a function.
 * @property {boolean} domHandler Whether React declares a DOM event handler with this name.
 * @property {boolean} optional Whether the prop is optional.
 */

const PROBE = '__mui_props_probe__.ts';

/** @type {ts.CompilerOptions} */
const COMPILER_OPTIONS = {
  strict: true,
  jsx: ts.JsxEmit.ReactJSX,
  module: ts.ModuleKind.Preserve,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  target: ts.ScriptTarget.ES2022,
  skipLibCheck: true,
  noEmit: true,
  types: [],
};

/**
 * Own props of `type` exported by `module`. `type` may carry type arguments for generic props types:
 * `AutocompleteProps<unknown, boolean, boolean, boolean>`.
 *
 * @param {{ module: string, type: string, cwd?: string }} options
 * @returns {OwnProp[]}
 */
function listOwnProps({ module, type, cwd = process.cwd() }) {
  const name = type.split('<')[0]?.trim() ?? type;
  const args = type.slice(name.length);
  const { checker, types } = probeTypes(
    [
      `import type { ${name} as Target } from '${module}';`,
      `import type { DOMAttributes } from 'react';`,
      `export type Probe = [Target${args}, DOMAttributes<unknown>];`,
    ],
    cwd,
    `Cannot resolve type "${type}" from "${module}".`,
  );
  const [target, dom] = types;
  if (!target || !dom) throw new Error(`Cannot read type "${type}" from "${module}".`);
  const domHandlers = new Set(checker.getPropertiesOfType(dom).map((p) => p.getName()));
  return ownPropsOfType(checker, target, domHandlers);
}

/**
 * Compiles a virtual file whose `Probe` tuple type lists the types to read.
 *
 * @param {string[]} lines Source of the probe file.
 * @param {string} cwd Directory module resolution starts from.
 * @param {string} [unresolvedMessage] Error message when an import cannot be resolved.
 * @returns {{ checker: ts.TypeChecker, types: readonly ts.Type[] }}
 */
function probeTypes(lines, cwd, unresolvedMessage = 'Cannot resolve the probe imports.') {
  const probe = path.join(cwd, PROBE);
  const text = lines.join('\n');
  const host = ts.createCompilerHost(COMPILER_OPTIONS);
  const readFile = host.readFile.bind(host);
  const fileExists = host.fileExists.bind(host);
  const getSourceFile = host.getSourceFile.bind(host);
  host.readFile = (file) => (file === probe ? text : readFile(file));
  host.fileExists = (file) => file === probe || fileExists(file);
  host.getSourceFile = (file, language, ...rest) =>
    file === probe
      ? ts.createSourceFile(file, text, language, true)
      : getSourceFile(file, language, ...rest);

  const program = ts.createProgram([probe], COMPILER_OPTIONS, host);
  const checker = program.getTypeChecker();
  const source = program.getSourceFile(probe);
  const unresolved = ts
    .getPreEmitDiagnostics(program, source)
    .filter((d) => [2305, 2307, 2314, 2614].includes(d.code));
  if (!source || unresolved.length > 0) throw new Error(unresolvedMessage);
  const alias = source.statements.find(ts.isTypeAliasDeclaration);
  if (!alias) throw new Error('Probe type not found');
  const tuple = /** @type {ts.TypeReference} */ (checker.getTypeAtLocation(alias.name));
  return { checker, types: checker.getTypeArguments(tuple) };
}

/**
 * Own props of a resolved props type (used by `check-props` with the library program).
 *
 * @param {ts.TypeChecker} checker
 * @param {ts.Type} type
 * @param {Set<string>} domHandlers Names of React DOM event handler props.
 * @returns {OwnProp[]}
 */
function ownPropsOfType(checker, type, domHandlers) {
  return checker
    .getPropertiesOfType(type)
    .filter((prop) =>
      (prop.getDeclarations() ?? []).some((d) =>
        d.getSourceFile().fileName.replace(/\\/g, '/').includes('/@mui/'),
      ),
    )
    .map((prop) => {
      const propType = checker.getNonNullableType(checker.getTypeOfSymbol(prop));
      const signature = callSignature(propType);
      return {
        name: prop.getName(),
        type: checker.typeToString(propType, undefined, ts.TypeFormatFlags.NoTruncation),
        callback: signature ? { params: signature.getParameters().map((p) => p.getName()) } : null,
        domHandler: domHandlers.has(prop.getName()),
        optional: (prop.getFlags() & ts.SymbolFlags.Optional) !== 0,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * The call signature of a function type, or of the first callable member of a union.
 *
 * @param {ts.Type} type
 * @returns {ts.Signature | undefined}
 */
function callSignature(type) {
  const own = type.getCallSignatures()[0];
  if (own) return own;
  if (type.isUnion()) {
    for (const member of type.types) {
      const signature = member.getCallSignatures()[0];
      if (signature) return signature;
    }
  }
  return undefined;
}

/**
 * Names of the DOM event handler props React declares (`onClick`, `onBlur` …).
 *
 * @param {{ cwd?: string }} [options]
 * @returns {Set<string>}
 */
function listDomHandlers({ cwd = process.cwd() } = {}) {
  const { checker, types } = probeTypes(
    [
      "import type { DOMAttributes } from 'react';",
      'export type Probe = [DOMAttributes<unknown>];',
    ],
    cwd,
  );
  const [dom] = types;
  if (!dom) throw new Error('Cannot resolve React DOMAttributes.');
  return new Set(checker.getPropertiesOfType(dom).map((prop) => prop.getName()));
}

module.exports = { listDomHandlers, listOwnProps, ownPropsOfType };
