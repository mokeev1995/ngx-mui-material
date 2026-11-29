import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const script = fileURLToPath(new URL('./semver-at-least.mjs', import.meta.url));

function exitCode(...args) {
  try {
    execFileSync(process.execPath, [script, ...args], { stdio: 'pipe' });
    return 0;
  } catch (error) {
    return error.status;
  }
}

describe('semver-at-least', () => {
  it.each([
    ['10.9.8', 1],
    ['11.5.0', 1],
    ['11.5.1', 0],
    ['11.21.3', 0],
    ['12.2.3', 0],
    ['11.6.0-pre.1', 0],
    ['v12.0.0', 0],
  ])('%s against 11.5.1 exits with %i', (version, code) => {
    expect(exitCode(version, '11.5.1')).toBe(code);
  });

  it('exits with 2 without arguments', () => {
    expect(exitCode()).toBe(2);
  });
});
