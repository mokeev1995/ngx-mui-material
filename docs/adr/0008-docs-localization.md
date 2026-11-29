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

## Addendum (stage 4)

- Implemented by `tools/build-docs.mjs`: `ng build docs --output-path=dist/docs/<locale>` with `DOCS_LOCALE`, then `dist/docs/site` (English at the root, Russian in `ru/`, `404.html`, `.nojekyll`). The Vite `base` is `/ngx-mui-material/` or `/ngx-mui-material/ru/` (`DOCS_BASE` overrides the site base).
- Search: `NgDocDefaultSearchEngine` builds the Orama index in the browser with the default (English) tokenizer, which drops Cyrillic words; a Russian `stemmer` alone does not help. Russian full-text search needs a `language` option upstream or our own search engine (ROADMAP 4.14).
