// Smoke test of `ng add`: packs the built library, installs it into a fresh Angular application
// with `ng add`, builds the app and checks in Chromium that a MuiButton is rendered with the theme.
// Then checks the size of the build and that unused entry points (Data Grid, Charts, …) are tree-shaken out.
// Needs `npm run build` first and network access (npm registry).
// Usage: node tools/ng-add-smoke.mjs [--angular=22|latest|<version>]
import { execFileSync } from 'node:child_process';
import {
  createReadStream,
  existsSync,
  readFileSync,
  mkdtempSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertBundle, measureBundle } from './bundle-report.mjs';

const angular = process.argv.find((arg) => arg.startsWith('--angular='))?.slice(10) ?? '22';
/** Gzipped JavaScript budget of an app that uses one button (themed, with the React runtime). */
const BUDGET = { maxGzipBytes: 220_000 };
/** Markers of entry points the smoke app does not import. */
const UNUSED = [
  'MuiDataGrid-',
  'MuiChartsSurface',
  'MuiSimpleTreeView',
  'MuiDateCalendar',
  'MuiEventCalendar',
  'MuiChatBox',
];

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist/ngx-mui-material');
// Outside the repository: `ng new` refuses to run inside an Angular workspace.
const work = mkdtempSync(join(tmpdir(), 'ng-add-smoke-'));
const app = join(work, 'smoke');

function run(command, args, cwd) {
  console.log(`\n$ ${command} ${args.join(' ')}`);
  return execFileSync(command, args, { cwd, stdio: ['ignore', 'inherit', 'inherit'] });
}

if (!existsSync(join(dist, 'schematics/collection.json'))) {
  throw new Error(
    'dist/ngx-mui-material is missing or has no schematics: run `npm run build` first.',
  );
}

// 1. Pack the built package.
const packed = execFileSync('npm', ['pack', dist, '--pack-destination', work], { encoding: 'utf8' })
  .trim()
  .split('\n')
  .pop();
const tarball = join(work, packed);

// 2. A fresh application, 3. ng add from the tarball.
run(
  'npx',
  ['-y', `@angular/cli@${angular}`, 'new', 'smoke', '--defaults', '--skip-git', '--ssr=false'],
  work,
);
run('npx', ['ng', 'add', tarball, '--defaults', '--skip-confirmation'], app);

// 4. Use a button.
const appTs = join(app, 'src/app/app.ts');
const source = readFileSync(appTs, 'utf8')
  .replace(/imports: \[/, 'imports: [MuiButton, ')
  .replace(/^/, "import { MuiButton } from 'ngx-mui-material/material';\n");
writeFileSync(appTs, source.replace(', ]', ']'));
writeFileSync(
  join(app, 'src/app/app.html'),
  '<mui-button variant="contained">Smoke</mui-button>\n',
);

// 5. Build.
run('npx', ['ng', 'build'], app);

const report = measureBundle(join(app, 'dist/smoke/browser'), { forbidden: UNUSED });
console.log(
  `\nBundle: ${report.bytes} bytes, ${report.gzipBytes} gzipped, in ${report.files.length} files.`,
);
assertBundle(report, BUDGET);

// 6. Serve the output and look at it in Chromium.
const site = join(app, 'dist/smoke/browser');
const types = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.ico': 'image/x-icon',
};
const server = createServer((request, response) => {
  const requested = join(site, decodeURIComponent(new URL(request.url, 'http://x').pathname));
  const file =
    existsSync(requested) && statSync(requested).isFile() ? requested : join(site, 'index.html');
  response.setHeader('content-type', types[extname(file)] ?? 'application/octet-stream');
  createReadStream(file).pipe(response);
});
await new Promise((done) => server.listen(0, done));
const { chromium } = await import('playwright');
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(`http://localhost:${server.address().port}/`);
  const button = page.locator('.MuiButton-root');
  await button.waitFor({ state: 'visible', timeout: 15_000 });
  const background = await button.evaluate((el) => getComputedStyle(el).backgroundColor);
  if (background !== 'rgb(25, 118, 210)') {
    throw new Error(`The MUI theme is not applied to the button: background is ${background}.`);
  }
  if (errors.length) throw new Error(`Page errors:\n${errors.join('\n')}`);
  console.log('\nng add smoke test passed.');
  rmSync(work, { recursive: true, force: true });
} finally {
  await browser.close();
  server.close();
}
