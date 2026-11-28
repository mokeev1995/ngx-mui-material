// Conventional Commits with the scopes of this repository (see CLAUDE.md, "Commits").
export default {
  extends: ['@commitlint/config-conventional'],
  // Dependabot writes "chore(deps-dev): Bump x from 1 to 2"; its messages are not ours to restyle.
  ignores: [(message) => /^\w+(\([\w-]+\))?: Bump /.test(message)],
  rules: {
    'scope-enum': [
      2,
      'always',
      [
        'repo',
        'core',
        'forms',
        'material',
        'lab',
        'router',
        'testing',
        'ng-add',
        'data-grid',
        'date-pickers',
        'charts',
        'tree-view',
        'scheduler',
        'chat',
        'docs',
        'schematics',
        'tools',
        'ci',
        'deps',
        'release',
        'adr',
      ],
    ],
    // Commit bodies hold prose paragraphs and the Co-Authored-By trailer; long lines are fine.
    'body-max-line-length': [0],
    'footer-max-line-length': [0],
  },
};
