# Contributing

## Local setup

1. Fork and clone the repository.
2. Install the dependencies (Node.js 24): `npm install`.

## Scripts

- `npm test`: the unit tests (Vitest with jsdom on React 19, `components/test/`). A test fails when React logs an
  error or a warning.
- `npm run build:lib`: format, typing and advisory checks, then the publishable package in `dist/`
  (`scripts/build-lib.mjs`, about 7 minutes).
- `npm run dev:link`: build once and rebuild on change; link `dist/` into an app with `npm link` to try a change
  there.
- `npm run dev` / `npm run build`: the documentation site (react-prime.webart.work).
- `npm run format`, `npm run format:check`, `npm run type:check`.
- `npm run changeset`: add a changeset interactively.

## From pull request to release

1. **Branch** from `master` (`fix/<component>-<topic>`, `feat/<component>-<topic>`).
2. **Change and test.** `npm test`, `npm run build:lib`. Add a spec in `components/test/` for every fix. Check the
   change in [react-app](https://github.com/WebArtWork/react-app) with the preview build (step 5) when apps can
   see it.
3. **Add a changeset** in `.changeset/<topic>.md` (see `.changeset/README.md`). A pull request that changes no
   shipped file needs none; one that releases nothing but touches shipped files gets `npx changeset --empty`.
4. **Open the pull request** and fill in the template. The title is a conventional commit (`fix(dropdown): ...`).
5. **CI** checks the format and typings, runs the tests, builds the package, checks that a changeset is there and
   publishes a pkg.pr.new preview an app can install before the release.
6. **Review and merge** (squash). The changesets wait on `master`.
7. **Release pull request.** The Release workflow opens or updates "chore(release): publish". It bumps the version
   and writes `CHANGELOG.md`, every entry with its pull request link and author.
8. **Release.** Merging the release pull request publishes the package from `dist/` (npm trusted publishing, with
   provenance), tags it (`@wawjs/react-prime@19.1.0`) and creates a GitHub release.

### Writing the summary

The summary is the changelog entry app developers read: what changes for the app in one or two sentences, with
props and components in backticks, and what apps must do, if anything.

## Versions

The major version is the React major the package supports: `19.x.y` for React 19. When React releases a new
major, the package is updated and released as that major (`20.0.0` for React 20) with the changes in
`BREAKING.md`. Between React majors there are no breaking releases: `minor` for new components, props and
options, `patch` for fixes.

## Code

- Our own code only. Never copy code from upstream PrimeReact or its newer versions.
- Function components and hooks; inside the library, components take `ref` as a prop (React 19), not through
  `React.forwardRef`. Public components keep `forwardRef` until the next React major, so apps do not see a change.
- Browser APIs only in effects and event handlers, never during render, so server rendering and pre-rendering
  work.
- Prettier formats the code (`.prettierrc.json`); see `CODING_STANDARDS.md`.
