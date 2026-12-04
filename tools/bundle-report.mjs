// Size and tree-shaking check of an application build: sums the JavaScript of a build directory and
// finds markers of code that must not be in it (an unused entry point of the library).
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { gzipSync } from 'node:zlib';

/** Every `.js` file below `dir`, as paths relative to it. */
function scripts(dir, base = dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return scripts(path, base);
    return entry.name.endsWith('.js') ? [relative(base, path)] : [];
  });
}

/**
 * Measures the JavaScript of a build.
 * @param {string} dir build output (`dist/<app>/browser`)
 * @param {{ forbidden?: string[] }} [options] markers that must not appear in any file
 */
export function measureBundle(dir, { forbidden = [] } = {}) {
  const files = scripts(dir).map((name) => {
    const text = readFileSync(join(dir, name), 'utf8');
    return { name, text, bytes: Buffer.byteLength(text), gzipBytes: gzipSync(text).length };
  });
  return {
    files: files.map(({ name, bytes, gzipBytes }) => ({ name, bytes, gzipBytes })),
    bytes: files.reduce((sum, file) => sum + file.bytes, 0),
    gzipBytes: files.reduce((sum, file) => sum + file.gzipBytes, 0),
    leaks: files.flatMap((file) =>
      forbidden
        .filter((marker) => file.text.includes(marker))
        .map((marker) => ({ file: file.name, marker })),
    ),
  };
}

/** Throws when the build is over the gzip budget or contains a forbidden marker. */
export function assertBundle(report, { maxGzipBytes }) {
  if (report.leaks.length) {
    const list = report.leaks.map(({ file, marker }) => `${marker} in ${file}`).join(', ');
    throw new Error(`Code that is not used got into the bundle: ${list}.`);
  }
  if (report.gzipBytes > maxGzipBytes) {
    throw new Error(
      `The bundle is ${report.gzipBytes} bytes gzipped, over the budget of ${maxGzipBytes}.`,
    );
  }
}
