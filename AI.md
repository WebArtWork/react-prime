# AI usage guide for @wawjs/react-prime

Context for Codex, Claude Code, Cursor and other coding agents in a React project that depends on
`@wawjs/react-prime`.

## Agent instructions

Copy these notes into the project's `AGENTS.md` or `CLAUDE.md`:

```md
- This React 19 project uses `@wawjs/react-prime` (an MIT continuation of PrimeReact 10.9.9) for UI components.
- Import each component from its own entry point: `import { Button } from '@wawjs/react-prime/button';`.
  The root entry `@wawjs/react-prime` exports everything but pulls in the whole library.
- Wrap the app once in `PrimeReactProvider` from `@wawjs/react-prime/api` for app-wide options (ripple, z-index,
  locale, `unstyled`, pass-through).
- Styles and themes come from the package (`@wawjs/react-prime/resources/themes/<theme>/theme.css` and
  `@wawjs/react-prime/resources/primereact.min.css`) or from `unstyled` mode with the pass-through presets.
- The package major is the React major: `19.x.y` needs React 19. Do not install it in a React 18 app.
- Components render on the server and during pre-rendering; overlays (Dropdown panels, Dialogs, Toasts) mount
  in the browser only.
```

## Setup

```tsx
import { PrimeReactProvider } from '@wawjs/react-prime/api';
import '@wawjs/react-prime/resources/themes/lara-light-blue/theme.css';
import '@wawjs/react-prime/resources/primereact.min.css';

export function App() {
    return <PrimeReactProvider value={{ ripple: true }}>{/* routes */}</PrimeReactProvider>;
}
```

## Notes

- `ref` on an exported component gives its imperative API (`toast.current.show(...)`, `dialog` elements) as before.
- Use controlled props (`value` with `onChange`) for form components; `value={null}` means empty.
- Demos of every component: https://react-prime.webart.work. Package demos with our other React packages:
  https://github.com/WebArtWork/react-app.
