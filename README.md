# react-prime

**An MIT-licensed React 19 UI component library continuing from the PrimeReact 10.9.9 codebase.**

### About react-prime

react-prime is an independent, free and open-source React UI library maintained by Web Art Work and contributors.

The project continues development from the MIT-licensed PrimeReact 10.9.9 codebase and will remain MIT licensed.

### Why this project exists

We love and greatly appreciate the work created by the PrimeReact team and community over the years.

**We hoped to see PrimeReact continue as an open-source MIT-licensed project. When that direction changed, we decided to continue the final MIT-licensed 10.9.9 codebase independently as react-prime.**

Our goal is to preserve and build upon the substantial work already contributed by the PrimeReact team and community instead of starting another React UI library from zero.

### Installation

```bash
npm install @wawjs/react-prime
```

The major version follows React: `19.x.y` needs React 19 (`react`, `react-dom` `^19.0.0`). Apps on React 17 or 18 stay on
`1.0.2`. Changes are listed in [CHANGELOG.md](./CHANGELOG.md), migrations in [BREAKING.md](./BREAKING.md).

```tsx
import { PrimeReactProvider } from '@wawjs/react-prime/api';
import { Button } from '@wawjs/react-prime/button';
import '@wawjs/react-prime/resources/themes/lara-light-blue/theme.css';
import '@wawjs/react-prime/resources/primereact.min.css';

export function App() {
    return (
        <PrimeReactProvider>
            <Button label="Save" />
        </PrimeReactProvider>
    );
}
```

Documentation and demos: https://react-prime.webart.work.

### Development

This repository uses npm and Node.js 24:

```bash
npm install
npm test
npm run build:lib
```

* `npm test` runs the Vitest specs on React 19
* `npm run build:lib` builds the publishable package in `dist/`
* `npm run dev` / `npm run build` run and build the documentation site
* `npm run format` / `npm run format:check` format the code with Prettier

Every change goes through a pull request with a changeset; see [CONTRIBUTING.md](./CONTRIBUTING.md).

### License

MIT, see [LICENSE.md](./LICENSE.md). Original work Copyright (c) 2016-2026 PrimeTek; modifications and ongoing development Copyright (c) 2026 Web Art Work.

### Thank you

To everyone who used PrimeReact, filed an issue, opened a pull request, answered a question, or simply built something with it, thank you. This library reached hundreds of millions of downloads because of you.
