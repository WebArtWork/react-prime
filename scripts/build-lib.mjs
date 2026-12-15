// Builds the publishable package into dist/ on every platform (the old build:lib:windows script is gone):
// rollup bundles every component, gulp copies styles, themes, typings and the package files, and the API scripts
// write api-doc and web-types. `--watch` keeps rollup running for `npm run dev:link`.
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const watch = process.argv.includes('--watch');
const isWindows = process.platform === 'win32';
const env = { ...process.env, NODE_ENV: 'production', INPUT_DIR: 'components/lib/', OUTPUT_DIR: 'dist/' };

const run = (command, args) => {
    const result = spawnSync(isWindows ? 'cmd.exe' : command, isWindows ? ['/d', '/s', '/c', command, ...args] : args, { cwd: rootDir, env, stdio: 'inherit' });

    if (result.error) throw result.error;
    if (result.status !== 0) process.exit(result.status ?? 1);
};

const npx = isWindows ? 'npx.cmd' : 'npx';

if (watch) {
    run(npx, ['gulp', 'build-resources']);
    run(isWindows ? 'npm.cmd' : 'npm', ['run', 'build:api']);
    run(npx, ['rollup', '-c', '--watch']);
} else {
    run(npx, ['rollup', '-c']);
    run(npx, ['gulp', 'build-resources']);
    run(isWindows ? 'npm.cmd' : 'npm', ['run', 'build:api']);
}
