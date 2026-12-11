---
"@mellowcad/engine": minor
---

The message formatter is now `@eloqnt/icu-minify`, the name next-intl's author gave `icu-minify` in its 4.16.1 (the same code, renamed), and the engine no longer brings `icu-minify`. Compile your messages with `@eloqnt/icu-minify/compile`. Messages compiled with `icu-minify` keep working, as the compiled form is the same, but a host that imported `icu-minify` without listing it among its own dependencies must now install it, or switch to the new name.
