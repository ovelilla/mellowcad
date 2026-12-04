---
"@mellowcad/editor": patch
---

`react-dom` is a peer dependency, as `react` is. The ribbon's `flushSync` imports it, and undeclared it was bundled into `dist`, so a host loaded a second copy, which failed at its first render.
