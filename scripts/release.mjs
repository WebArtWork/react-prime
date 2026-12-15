// Publishes @wawjs/react-prime when its version is not on npm yet. Run by .github/workflows/release.yml when the
// Changesets release pull request is merged; never by hand.
//
// The package is published from dist/ (the build writes the publishable package.json there), so
// `changeset publish`, which publishes the source folder, cannot be used. This script:
// 1. builds the package (`npm run build:lib`);
// 2. runs `npm publish ./dist --provenance --access public` (trusted publishing: npm takes the identity from the
//    workflow's OIDC token, no npm token is stored in the repository);
// 3. creates the git tag `@wawjs/react-prime@<version>` and appends a `git-tag` event to the file in
//    CHANGESETS_OUTPUT, which changesets/action reads to push the tag and create the GitHub release.
//
// `--dry-run` checks what would be published without publishing or tagging; `--skip-build` uses the dist folder of
// an earlier build (CI builds first).
import { spawnSync } from 'node:child_process';
import { appendFileSync, existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dryRun = process.argv.includes('--dry-run');
const skipBuild = process.argv.includes('--skip-build');
const isWindows = process.platform === 'win32';
const npm = isWindows ? 'npm.cmd' : 'npm';
const dist = 'dist';

const run = (command, args, options = {}) => {
    const result = spawnSync(isWindows ? 'cmd.exe' : command, isWindows ? ['/d', '/s', '/c', command, ...args] : args, { cwd: rootDir, encoding: 'utf8', ...options });

    if (result.error) throw result.error;

    return result;
};

const readJson = (file) => JSON.parse(readFileSync(path.join(rootDir, file), 'utf8').replace(/^﻿/, ''));

const { name, version } = readJson('package.json');

const isPublished = () => {
    const result = run(npm, ['view', `${name}@${version}`, 'version']);

    if (result.status === 0) return result.stdout.trim() === version;

    // Only a 404 means "not published": any other failure (authentication, rate limit, outage) stops the release,
    // so a version that is on npm is never published twice.
    if (/E404|404 Not Found/.test(result.stderr)) return false;

    console.error(`npm view ${name}@${version} failed (${result.status}): ${result.stderr.trim()}`);
    process.exit(1);
};

// A dry run always checks the build; a release skips the build when the version is on npm already.
const published = isPublished();

const tag = `${name}@${version}`;

// Tags the release and tells changesets/action, which pushes the tag and creates the GitHub release.
const tagAndReport = () => {
    if (run('git', ['tag', '--list', tag]).stdout.trim() !== tag) run('git', ['tag', tag]);

    if (process.env.CHANGESETS_OUTPUT) {
        appendFileSync(process.env.CHANGESETS_OUTPUT, JSON.stringify({ type: 'git-tag', tag, packageName: name }) + '\n');
    }
};

// Fails instead of guessing: an empty answer from a failed ls-remote would read as "no tag".
const tagIsPushed = () => {
    const result = run('git', ['ls-remote', '--tags', 'origin', `refs/tags/${tag}`]);

    if (result.status !== 0) {
        console.error(`git ls-remote failed (${result.status}): ${result.stderr.trim()}`);
        process.exit(1);
    }

    return result.stdout.trim() !== '';
};

// A pushed tag whose GitHub release is missing (creating it failed after the tag was pushed). Checked only in the
// release workflow, where gh has a token; elsewhere the answer is "not missing".
const releaseIsMissing = (tag) => {
    if (!process.env.CHANGESETS_OUTPUT || !process.env.GITHUB_REPOSITORY) return false;

    const result = run('gh', ['release', 'view', tag, '--repo', process.env.GITHUB_REPOSITORY, '--json', 'tagName']);

    if (result.status === 0) return false;

    if (/release not found/i.test(result.stderr)) return true;

    console.error(`gh release view ${tag} failed (${result.status}): ${result.stderr.trim()}`);
    process.exit(1);
};

if (published && !dryRun) {
    // A rerun after the publish succeeded but tagging failed: finish the tag and release without publishing again.
    if (!tagIsPushed()) {
        tagAndReport();
        console.log(`${tag} is on npm but its tag is missing; tagged it for the GitHub release.`);
    } else if (releaseIsMissing(tag)) {
        tagAndReport();
        console.log(`${tag} is tagged without a GitHub release; reported it so the release is created.`);
    } else {
        console.log(`${tag} is already on npm and tagged. Nothing to publish.`);
    }

    process.exit(0);
}

if (!skipBuild) {
    const build = run(npm, ['run', 'build:lib'], { stdio: 'inherit' });

    if (build.status !== 0) process.exit(build.status ?? 1);
}

if (!existsSync(path.join(rootDir, dist, 'package.json'))) {
    console.error(`${dist}/package.json is missing; the build did not produce ${name}.`);
    process.exit(1);
}

const built = readJson(`${dist}/package.json`);

if (built.name !== name || built.version !== version) {
    console.error(`${dist}/package.json is ${built.name}@${built.version}, expected ${name}@${version}.`);
    process.exit(1);
}

if (dryRun) {
    console.log(published ? `${dist} is ${name}@${version}, which is on npm already; nothing would be published.` : `Would publish ${name}@${version} from ${dist}.`);
    process.exit(0);
}

console.log(`\n=== Publishing ${name}@${version} ===`);
const publish = run(npm, ['publish', `./${dist}`, '--provenance', '--access', 'public'], { stdio: 'inherit' });

if (publish.status !== 0) process.exit(publish.status ?? 1);

tagAndReport();

console.log(`Published and tagged ${tag}.`);
