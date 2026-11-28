# 0008 — Documentation in English and Russian

**Status:** Accepted · 2026-11-28 · Spike S6

## Findings

- NG-DOC has no multi-language content; the documented approach is one build per language.
- `ng-doc.page.ts` is evaluated by the generator in Node **and** bundled for the browser: `process.env.X` is `{}` in the bundle, so a page config reading the environment differs between server and client.
- With `define: { 'process.env.DOCS_LOCALE': JSON.stringify(locale) }` in `vite.config.mjs` and `DOCS_LOCALE=ru` for the generator, `title: process.env.DOCS_LOCALE === 'ru' ? … : …` and `mdFile: … ? './index.ru.md' : './index.md'` agree in HTML, bundle and search index.

## Decision

- Two builds: `DOCS_LOCALE=en` → `/ngx-mui-material/`, `DOCS_LOCALE=ru` → `/ngx-mui-material/ru/` (Vite `base`, output folders per locale).
- One set of page files: `index.md` + `index.ru.md`; `title` and `mdFile` from `process.env.DOCS_LOCALE` (typed by a `.d.ts`); demos are shared and use `t()` with `messages.en.ts` / `messages.ru.ts`.
- NG-DOC UI texts: `provideNgDocTexts(NG_DOC_TEXTS_RU)` in the RU build.
- A language switch links to the same path in the other build.
