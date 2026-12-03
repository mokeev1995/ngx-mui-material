import { SchematicsException, chain, noop, type Rule, type Tree } from '@angular-devkit/schematics';
import {
  DependencyType,
  ExistingBehavior,
  addDependency,
  addRootProvider,
  readWorkspace,
  updateWorkspace,
  type ProjectDefinition,
} from '@schematics/angular/utility';
import type { Schema } from './schema';
import { EXTRA_VERSIONS, MIN_ANGULAR_MAJOR, PEER_VERSIONS } from './versions';

const LIBRARY = 'ngx-mui-material';
const RUNTIME_PEERS = [
  'react',
  'react-dom',
  'ngx-react-interop',
  '@mui/material',
  '@emotion/react',
  '@emotion/styled',
  '@emotion/cache',
] as const;
/** The adapter class (import path of `@mui/x-date-pickers`) and the library of each date option. */
const DATE_ADAPTERS = {
  dayjs: { adapter: 'AdapterDayjs', library: 'dayjs' },
  'date-fns': { adapter: 'AdapterDateFns', library: 'date-fns' },
  luxon: { adapter: 'AdapterLuxon', library: 'luxon' },
  moment: { adapter: 'AdapterMoment', library: 'moment' },
} as const;
const FONT_WEIGHTS = [300, 400, 500, 700] as const;
const GOOGLE_FONTS_LINKS = `    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet">
`;

interface Target {
  readonly name: string;
  readonly project: ProjectDefinition;
  readonly sourceRoot: string;
}

async function resolveTarget(tree: Tree, requested: string | undefined): Promise<Target> {
  const workspace = await readWorkspace(tree);
  const applications = [...workspace.projects].filter(
    ([, project]) => project.extensions['projectType'] === 'application',
  );
  const name = requested ?? (applications.length === 1 ? applications[0]?.[0] : undefined);
  if (!name) {
    throw new SchematicsException(
      'Several applications found: pass --project to choose the one to configure.',
    );
  }
  const project = workspace.projects.get(name);
  if (project?.extensions['projectType'] !== 'application') {
    throw new SchematicsException(`Project "${name}" is not an application.`);
  }
  return {
    name,
    project,
    sourceRoot: project.sourceRoot ?? `${project.root}/src`.replace(/^\//, ''),
  };
}

function mainFile(project: ProjectDefinition): string {
  const options = project.targets.get('build')?.options ?? {};
  const main = options['browser'] ?? options['main'];
  if (typeof main !== 'string') {
    throw new SchematicsException('The application has no browser entry file (build options).');
  }
  return main;
}

function checkAngularVersion(tree: Tree): void {
  const manifest = JSON.parse(tree.readText('/package.json')) as {
    dependencies?: Record<string, string>;
  };
  const range = manifest.dependencies?.['@angular/core'] ?? '';
  const major = Number(/\d+/.exec(range)?.[0]);
  if (!(major >= MIN_ANGULAR_MAJOR)) {
    throw new SchematicsException(
      `ngx-mui-material requires Angular ${MIN_ANGULAR_MAJOR} or newer, found "${range}".`,
    );
  }
}

function checkStandalone(tree: Tree, project: ProjectDefinition): void {
  if (!tree.readText(mainFile(project)).includes('bootstrapApplication')) {
    throw new SchematicsException(
      'Only standalone applications (bootstrapApplication) are supported; found a module-based one.',
    );
  }
}

function dependencies(options: Schema): Rule {
  const rules: Rule[] = [];
  const add = (name: string, version: string | undefined, type = DependencyType.Default) => {
    if (version)
      rules.push(addDependency(name, version, { type, existing: ExistingBehavior.Skip }));
  };
  for (const name of RUNTIME_PEERS) add(name, PEER_VERSIONS[name]);
  if (options.font === 'fontsource')
    add('@fontsource/roboto', EXTRA_VERSIONS['@fontsource/roboto']);
  if (options.icons) add('@mui/icons-material', PEER_VERSIONS['@mui/material']);
  for (const name of options.packages) add(`@mui/${name}`, PEER_VERSIONS[`@mui/${name}`]);
  if (options.packages.includes('x-date-pickers')) {
    const library = DATE_ADAPTERS[options.dateAdapter].library;
    add(library, EXTRA_VERSIONS[library]);
    if (library === 'luxon')
      add('@types/luxon', EXTRA_VERSIONS['@types/luxon'], DependencyType.Dev);
  }
  add('@types/react', EXTRA_VERSIONS['@types/react'], DependencyType.Dev);
  add('@types/react-dom', EXTRA_VERSIONS['@types/react-dom'], DependencyType.Dev);
  return chain(rules);
}

const THEMES: Record<Schema['theme'], string> = {
  light: 'createTheme({})',
  dark: "createTheme({ palette: { mode: 'dark' } })",
  system: 'createTheme({ colorSchemes: { light: true, dark: true } })',
};

function themeFile(theme: Schema['theme']): string {
  return `import { createTheme } from '@mui/material/styles';

/** The MUI theme of the application. Customize it: https://mui.com/material-ui/customization/theming/ */
export const muiTheme = ${THEMES[theme]};
`;
}

function createTheme(options: Schema, target: Target): Rule {
  return (tree) => {
    const path = `/${target.sourceRoot}/app/mui-theme.ts`;
    if (!tree.exists(path)) tree.create(path, themeFile(options.theme));
  };
}

function provider(options: Schema, target: Target): Rule {
  return (tree) => {
    const configPath = `/${target.sourceRoot}/app/app.config.ts`;
    if (tree.exists(configPath) && tree.readText(configPath).includes('provideMui(')) return;
    return chain([
      addRootProvider(target.name, ({ code, external }) => {
        const mui = (name: string) => external(name, LIBRARY);
        const features = [`${mui('withMuiTheme')}(${external('muiTheme', './mui-theme')})`];
        if (options.cssBaseline) features.push(`${mui('withCssBaseline')}()`);
        if (options.formErrors) features.push(`${mui('withMuiFormErrors')}()`);
        if (options.packages.includes('x-date-pickers')) {
          const { adapter } = DATE_ADAPTERS[options.dateAdapter];
          const adapterClass = external(adapter, `@mui/x-date-pickers/${adapter}`);
          const withPickers = external('withDatePickers', `${LIBRARY}/x-date-pickers`);
          features.push(`${withPickers}({ dateAdapter: ${adapterClass} })`);
        }
        const call = `${mui('provideMui')}(${features.join(', ')})`;
        if (!options.strictMode) return code`${call}`;
        return code`${call}, ${external('provideReactInterop', 'ngx-react-interop')}(${external('withStrictMode', 'ngx-react-interop')}())`;
      }),
    ]);
  };
}

function font(options: Schema, target: Target): Rule {
  if (options.font === 'fontsource') {
    const entries = FONT_WEIGHTS.map((weight) => `@fontsource/roboto/${weight}.css`);
    return updateWorkspace((workspace) => {
      const build = workspace.projects.get(target.name)?.targets.get('build');
      if (!build) return;
      const styles = (build.options?.['styles'] as string[] | undefined) ?? [];
      const missing = entries.filter((entry) => !styles.includes(entry));
      build.options = { ...build.options, styles: [...missing, ...styles] };
    });
  }
  if (options.font === 'google-fonts') {
    return (tree) => {
      const path = `/${target.sourceRoot}/index.html`;
      const html = tree.readText(path);
      if (html.includes('fonts.googleapis.com/css2?family=Roboto')) return;
      tree.overwrite(
        path,
        html.replace(/(\n?)([ \t]*)<\/head>/, `\n${GOOGLE_FONTS_LINKS}$2</head>`),
      );
    };
  }
  return noop();
}

/** The `ng add ngx-mui-material` schematic. */
export function ngAdd(options: Schema): Rule {
  return async (tree) => {
    const target = await resolveTarget(tree, options.project);
    checkAngularVersion(tree);
    checkStandalone(tree, target.project);
    return chain([
      dependencies(options),
      createTheme(options, target),
      provider(options, target),
      font(options, target),
    ]);
  };
}
