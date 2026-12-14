# Breaking changes

## 19.0.0

The major version now follows the React major (`19.x.y` for React 19). Before, the package was `1.0.x`.

- **React 19 only.** The peers are `react`, `react-dom` and `@types/react` `^19.0.0`. React 17 and 18 are no longer
  supported; apps on them stay on `@wawjs/react-prime@1.0.2`.
- **Node.js 20 or newer** to install and build (`engines`).
- **Internal parts take `ref` as a prop.** The panels, sub menus, list bodies and messages that components render
  inside themselves no longer use `React.forwardRef`. Public components are unchanged: a `ref` on `Dropdown`,
  `DataTable` or any other exported component works as before.
- **`TriStateCheckbox`** no longer sets the `value` attribute of its hidden input (it was `true`, `false` or `null`,
  which React 19 reports as an error); the input is `checked` only when the value is `true`.

Migration: update React to 19 (`npm install react@19 react-dom@19 @types/react@19`), then
`npm install @wawjs/react-prime@19`.
