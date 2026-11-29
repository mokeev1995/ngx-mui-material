// Serves the built documentation (dist/docs/site) as GitHub Pages does: under the site base,
// `<path>/index.html` for a prerendered route, 404.html otherwise.
// Usage: node tools/docs-serve.mjs [--port=4300]
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const BASE = '/ngx-mui-material/';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.wasm': 'application/wasm',
  '.txt': 'text/plain',
};

/**
 * The file that answers a request path, and its status.
 *
 * @param {string} site
 * @param {string} url
 * @returns {{ file: string, status: number } | undefined}
 */
export function resolveRequest(site, url) {
  const pathname = decodeURIComponent(new URL(url, 'http://localhost').pathname);
  if (!pathname.startsWith(BASE)) return undefined;
  const relative = path.normalize(pathname.slice(BASE.length));
  if (relative.startsWith('..')) return undefined;
  const target = path.join(site, relative);
  if (existsSync(target) && statSync(target).isFile()) return { file: target, status: 200 };
  const index = path.join(target, 'index.html');
  if (existsSync(index)) return { file: index, status: 200 };
  return { file: path.join(site, '404.html'), status: 404 };
}

/**
 * Starts the server.
 *
 * @param {{ site: string, port: number }} options
 * @returns {Promise<import('node:http').Server>}
 */
export function serveDocs({ site, port }) {
  const server = createServer((request, response) => {
    if (request.url === '/') {
      response.writeHead(302, { location: BASE }).end();
      return;
    }
    const resolved = resolveRequest(site, request.url ?? '/');
    if (!resolved) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(resolved.status, {
      'content-type':
        TYPES[/** @type {keyof typeof TYPES} */ (path.extname(resolved.file))] ??
        'application/octet-stream',
    });
    createReadStream(resolved.file).pipe(response);
  });
  return new Promise((resolve) => server.listen(port, () => resolve(server)));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(
    process.argv.find((arg) => arg.startsWith('--port='))?.slice('--port='.length) ?? 4300,
  );
  const site = fileURLToPath(new URL('../dist/docs/site/', import.meta.url));
  await serveDocs({ site, port });
  console.log(`docs-serve: http://localhost:${port}${BASE}`);
}
