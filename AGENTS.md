# react-prime: agent guide

`WebArtWork/react-prime` is the React UI library `@wawjs/react-prime` and its documentation site
(react-prime.webart.work, Next.js, deployed to GitHub Pages from `master` by `deploy-docs.yml`). It continues the
MIT-licensed PrimeReact 10.9.9 codebase as our own fork. Styles and themes ship with the package.

Rule order: `../../AGENTS.md` (workspace), then `../AGENTS.md` (App ITKP, sections 12 and 13), then this file.
Progress and open work: `../roadmap.md` and `../plans/react-vue.md`.

## Rules

- **Our code only.** Modernize from this fork. Never copy code from upstream PrimeReact or its newer versions.
- **Versions follow React.** `19.x.y` supports React 19 (peers `react`, `react-dom`, `@types/react` `^19.0.0`).
  Only `minor` and `patch` until React 20; then every change in `BREAKING.md` and the package becomes `20.0.0`.
- **React 19 style.** Function components and hooks. Inside the library, components take `ref` as a prop; the
  exported components keep `React.forwardRef` until the next major so their public API does not move. No
  `defaultProps` on function components (defaults live in each `<Component>Base.defaultProps`, merged by
  `ComponentBase.getProps`). Browser APIs only in effects and handlers.
- **Tests.** Every fix gets a spec in `components/test/` (Vitest, jsdom, React 19). `setup.js` fails a test that
  logs through `console.error`, so React warnings count as failures. `all-components.spec.js` renders every
  exported component in `StrictMode`.
- **Typings.** The library is JavaScript with hand-written `.d.ts` files next to each component. `npm run
  type:check` checks them with `strict` against the React 19 types; keep it passing when a prop changes.

## Pull requests and releases (agents open them, the owner merges)

1. `git switch master && git pull`, then `git switch -c <type>/<topic>`.
2. Change, add specs, update `README.md` / `AI.md` / the component `.d.ts`. Run `npm test`, `npm run build:lib`.
3. Write `.changeset/<topic>.md` by hand (`patch` fixes, `minor` features; `major` only for the React major).
4. Plain conventional commit, push, `gh pr create --base master` with the template filled in.
5. When the pull request is ready: `gh pr edit <n> --repo WebArtWork/react-prime --add-reviewer @copilot`. Fix
   each comment on the branch or reply with a one-line reason for skipping it.
6. Watch CI to the end and fix failures. The Preview job publishes a pkg.pr.new build: try it in `react-app`.
7. After the merge, the Release workflow opens "chore(release): publish"; check it and tell the owner. Merging it
   publishes `./dist` with trusted publishing and provenance, tags `@wawjs/react-prime@<version>` and creates the
   GitHub release. Agents never merge, publish or tag.

19.0.0 is the exception: its version was set by hand (a major from 1.0.2 would be 2.0.0), its `CHANGELOG.md`
entry was written by hand, and merging that pull request publishes it directly (no changeset, so the Release
workflow goes straight to `scripts/release.mjs`).

## Layout

```text
components/lib/<component>/   the component (.js), its Base (props, styles), typings (.d.ts)
components/test/              Vitest specs and setup
components/doc, pages/        the documentation site (Next.js)
scripts/build-lib.mjs         builds dist/ (rollup, gulp resources, api-doc and web-types)
scripts/release.mjs           publishes dist/ when its version is not on npm (run by release.yml)
rollup.config.js              bundles and writes dist/package.json (peers, entry points)
```

## Open

- The documentation site still runs on Next.js; App ITKP apps use Vite and React Router. Moving it is a separate
  piece of work.
- The library is JavaScript with `.d.ts` typings; a move to TypeScript sources is open.
