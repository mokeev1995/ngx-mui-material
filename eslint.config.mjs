// @ts-check
import eslint from '@eslint/js';
import vitest from '@vitest/eslint-plugin';
import angular from 'angular-eslint';
import jsdoc from 'eslint-plugin-jsdoc';
import reactHooks from 'eslint-plugin-react-hooks';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

/** Decorator-based Angular APIs: the library is zoneless and signal-only. */
const decoratorApis = {
  name: '@angular/core',
  importNames: [
    'Input',
    'Output',
    'ViewChild',
    'ViewChildren',
    'ContentChild',
    'ContentChildren',
    'HostBinding',
    'HostListener',
    'NgZone',
  ],
  message:
    'Use signal APIs (input(), output(), model(), viewChild(), contentChildren(), host: {}): the library is zoneless and signal-only.',
};

/** Imports that cross entry point boundaries (PLAN §1.2). */
const boundaries = {
  testing: {
    group: ['ngx-mui-material/testing'],
    message: 'ngx-mui-material/testing is for specs only.',
  },
  relative: {
    regex: '^(\\.\\./)+([a-z0-9-]+/)?src/',
    message: 'Import other entry points by package name (ngx-mui-material, ngx-mui-material/…).',
  },
  secondary: {
    group: ['ngx-mui-material/*'],
    message: 'The core entry point must not import secondary entry points.',
  },
  mui: {
    group: ['ngx-mui-material/x-*', 'ngx-mui-material/lab'],
    message: 'ngx-mui-material/material must not import MUI X or Lab entry points.',
  },
};

/**
 * `no-restricted-imports` with the decorator ban and the given boundaries. Flat config replaces the
 * rule as a whole for a file, so every block repeats the full list.
 */
const restrictImports = (...patterns) => [
  'error',
  { paths: [decoratorApis], patterns: patterns.map((pattern) => boundaries[pattern]) },
];

const librarySources = ['projects/ngx-mui-material/**/*.ts', 'projects/ngx-mui-material/**/*.tsx'];
const libraryTests = ['**/*.spec.ts', '**/*.spec.tsx', 'projects/ngx-mui-material/test/**'];

export default defineConfig([
  {
    ignores: [
      'dist/**',
      'coverage/**',
      '.angular/**',
      'out-tsc/**',
      'node_modules/**',
      'ng-doc/**',
      '.cache/**',
      '.tmp/**',
    ],
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    extends: [
      eslint.configs.recommended,
      tseslint.configs.strict,
      tseslint.configs.stylistic,
      angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      'no-restricted-imports': ['error', { paths: [decoratorApis] }],
      '@angular-eslint/prefer-on-push-component-change-detection': 'error',
      '@angular-eslint/prefer-signals': 'error',
      '@angular-eslint/prefer-output-readonly': 'error',
      '@angular-eslint/no-output-native': 'error',
      '@angular-eslint/no-output-on-prefix': 'error',
      // Inputs are aliased to DOM attribute names such as `aria-label`.
      '@angular-eslint/no-input-rename': 'off',
      // Angular classes (components, directives) are legitimately empty when everything lives in metadata.
      '@typescript-eslint/no-extraneous-class': ['error', { allowWithDecorator: true }],
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },
  {
    files: ['projects/ngx-mui-material/**/*.ts', 'projects/ngx-mui-material/**/*.tsx'],
    rules: {
      '@angular-eslint/directive-selector': [
        'error',
        { type: 'attribute', prefix: 'mui', style: 'camelCase' },
      ],
      '@angular-eslint/component-selector': [
        'error',
        { type: 'element', prefix: 'mui', style: 'kebab-case' },
      ],
    },
  },
  {
    files: librarySources,
    ignores: [...libraryTests, 'projects/ngx-mui-material/testing/**'],
    rules: { 'no-restricted-imports': restrictImports('testing', 'relative') },
  },
  {
    // The testing entry point may use the others by package name, never by relative path.
    files: ['projects/ngx-mui-material/testing/**/*.ts'],
    ignores: libraryTests,
    rules: { 'no-restricted-imports': restrictImports('relative') },
  },
  {
    files: ['projects/ngx-mui-material/src/**/*.ts', 'projects/ngx-mui-material/src/**/*.tsx'],
    ignores: libraryTests,
    rules: { 'no-restricted-imports': restrictImports('testing', 'relative', 'secondary') },
  },
  {
    files: [
      'projects/ngx-mui-material/material/**/*.ts',
      'projects/ngx-mui-material/material/**/*.tsx',
    ],
    ignores: libraryTests,
    rules: { 'no-restricted-imports': restrictImports('testing', 'relative', 'mui') },
  },
  {
    // Every public symbol of the library has TSDoc.
    files: ['projects/ngx-mui-material/**/*.ts', 'projects/ngx-mui-material/**/*.tsx'],
    ignores: ['**/*.spec.ts', '**/*.spec.tsx', 'projects/ngx-mui-material/test/**'],
    plugins: { jsdoc },
    rules: {
      'jsdoc/require-jsdoc': [
        'error',
        {
          publicOnly: true,
          require: { ClassDeclaration: true, FunctionDeclaration: true },
          contexts: [
            'ExportNamedDeclaration > VariableDeclaration',
            'TSInterfaceDeclaration',
            'TSTypeAliasDeclaration',
          ],
        },
      ],
    },
  },
  {
    files: ['**/*.tsx'],
    plugins: { 'react-hooks': reactHooks },
    rules: { ...reactHooks.configs.recommended.rules },
  },
  {
    files: ['**/*.spec.ts', '**/*.spec.tsx', '**/test/**/*.ts'],
    plugins: { vitest },
    rules: {
      ...vitest.configs.recommended.rules,
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@angular-eslint/prefer-on-push-component-change-detection': 'off',
      // Test-only components and directives use a neutral `test-` prefix.
      '@angular-eslint/component-selector': 'off',
      '@angular-eslint/directive-selector': 'off',
    },
    languageOptions: { globals: vitest.environments.env.globals },
  },
  {
    files: ['**/*.html'],
    extends: [angular.configs.templateRecommended, angular.configs.templateAccessibility],
  },
]);
