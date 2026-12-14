# Changesets

Every pull request that changes what `@wawjs/react-prime` ships adds a file here (`.changeset/<topic>.md`). Its
text becomes the changelog entry for app developers. See `CONTRIBUTING.md`.

```md
---
'@wawjs/react-prime': patch
---

`Dropdown` now closes on Escape when it is filtered.
```

`patch` for fixes, `minor` for new components, props or options, `major` only for the next React major.
