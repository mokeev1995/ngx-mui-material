import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Version ranges `ng add` installs. The peer ranges are read from the `package.json` of this
 * package (the library's own in the repository, the published one after install), so the ranges
 * live in one place only.
 */
function readPeers(): Readonly<Record<string, string>> {
  const manifest = JSON.parse(readFileSync(join(__dirname, '../../package.json'), 'utf8')) as {
    peerDependencies?: Record<string, string>;
  };
  return manifest.peerDependencies ?? {};
}

/** Peer dependencies of the library by name. */
export const PEER_VERSIONS: Readonly<Record<string, string>> = readPeers();

/** Packages that are not peers of the library. */
export const EXTRA_VERSIONS = {
  '@types/react': '^19.0.0',
  '@types/react-dom': '^19.0.0',
  '@fontsource/roboto': '^5.0.0',
  dayjs: '^1.11.0',
  'date-fns': '^4.0.0',
  luxon: '^3.0.0',
  '@types/luxon': '^3.0.0',
  moment: '^2.30.0',
} as const;

/** Minimum Angular major version. */
export const MIN_ANGULAR_MAJOR = 22;
