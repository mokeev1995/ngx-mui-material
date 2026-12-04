# ROADMAP — `ngx-mui-material`

Единственный трекер выполнения [плана](PLAN.md). Обновляется в момент начала и завершения каждой задачи (скилл `track-roadmap`). Согласованность с каталогом docs проверяет `npm run check:catalog` (с этапа 3).

## Легенда

- Списки задач: `[ ]` todo · `[~]` in progress · `[x]` done · `[-]` won't do (с причиной) · `⏸` blocked (с причиной).
- Таблицы компонентов: ⬜ todo · 🔄 in progress · ✅ done · ➖ не применимо · ⛔ won't do (с причиной). `?` — существование компонента в установленной версии MUI проверяется на этапе.
- Колонки таблиц: _Children_ — результат аудита (`context` / `collect` / `data` / `—`, PLAN §1.5); _Props_ — `check:props` без пропусков; _Контрол_ — `value`/`checked` + `describeFormControlContract` зелёный (PLAN §1.6); _В Forms_ — контрол есть в главном демо страницы Forms (➖ — вариант с тем же контрактом, что у представителя в демо: `MuiInput*` рядом с `MuiTextField`, Desktop/Mobile/Static, поля и часы рядом с `MuiDatePicker`, `MuiTimePicker`, `MuiDateTimePicker`); _Demos_ — сделано/всего разделов MUI.

## Сводка этапов

| Этап | Название                                               | Статус | Коммит этапа                 | Коммит ревью                                             | Ревью                           |
| ---- | ------------------------------------------------------ | ------ | ---------------------------- | -------------------------------------------------------- | ------------------------------- |
| 0    | Bootstrap репозитория, инструменты, документы          | ✅     | `163a663`                    | `fix(repo): address stage 0 review`                      | [stage-00](reviews/stage-00.md) |
| 1    | Спайки S1–S10 и ADR                                    | ✅     | `9107c6d`                    | `fix(adr): address stage 1 review`                       | [stage-01](reviews/stage-01.md) |
| 2    | Core: провайдеры, тема, атрибуты, формы, тест-утилиты  | ✅     | `3366b9f`                    | `fix(core): address stage 2 review`                      | [stage-02](reviews/stage-02.md) |
| 3    | Dev-схематики и проверки `check:props`/`check:catalog` | ✅     | `7d8589d`                    | `fix(schematics): address stage 3 review`                | [stage-03](reviews/stage-03.md) |
| 4    | Фундамент документации (NG-DOC)                        | ✅     | `98da12b`                    | `fix(docs): address stage 4 review`                      | [stage-04](reviews/stage-04.md) |
| 5    | Material — кнопки                                      | ✅     | `d4ad408`                    | `fix(material): address stage 5 review`                  | [stage-05](reviews/stage-05.md) |
| 6    | `ng add`                                               | ✅     | `790ac29`                    | `fix(ng-add): address stage 6 review`                    | [stage-06](reviews/stage-06.md) |
| 7    | Material — текстовые поля и обвязка форм               | ✅     | `5cb2f15`                    | `fix(material): address stage 7 review`                  | [stage-07](reviews/stage-07.md) |
| 8    | Material — выбор                                       | ✅     | `dcbeafa`                    | `fix(material): address stage 8 review`                  | [stage-08](reviews/stage-08.md) |
| 9    | Material — Select и Autocomplete                       | ✅     | `7a003fc`                    | `049fe12` `fix(material): address stage 9 review`        | [stage-09](reviews/stage-09.md) |
| 10   | Material — Data display I                              | ✅     | `c811271`                    | `56bbe70` `fix(material): address stage 10 review`       | [stage-10](reviews/stage-10.md) |
| 11   | Material — Data display II                             | ✅     | `fd54794`                    | `a5fc58f` `fix(material): address stage 11 review`       | [stage-11](reviews/stage-11.md) |
| 12   | Material — Feedback                                    | ✅     | `bcb4df3`                    | `9b60dca` `fix(material): address stage 12 review`       | [stage-12](reviews/stage-12.md) |
| 13   | Material — Surfaces                                    | ✅     | `e1ea34c`                    | `fix(material): address stage 13 review`                 | [stage-13](reviews/stage-13.md) |
| 14   | Material — Navigation I                                | ✅     | `46a11e9`                    | `fix(material): address stage 14 review`                 | [stage-14](reviews/stage-14.md) |
| 15   | Material — Navigation II                               | ✅     | `1c1432e`                    | `fix(material): address stage 15 review`                 | [stage-15](reviews/stage-15.md) |
| 16   | Material — Layout                                      | ✅     | `9a2a19c`                    | `docs(repo): record stage 16 review`                     | [stage-16](reviews/stage-16.md) |
| 17   | Material — Utils                                       | ✅     | `d1b20e1`                    | `docs(repo): record stage 17 review`                     | [stage-17](reviews/stage-17.md) |
| 18   | Angular Router (`/router`)                             | ✅     | `6a66ab4`                    | `fix(router): address stage 18 review`                   | [stage-18](reviews/stage-18.md) |
| 19   | Lab                                                    | ✅     | `ba33702`                    | `docs(repo): record stage 19 review`                     | [stage-19](reviews/stage-19.md) |
| 20   | Data Grid — ядро                                       | ✅     | `1988710`                    | `docs(repo): record stage 20 review`                     | [stage-20](reviews/stage-20.md) |
| 21   | Data Grid — страницы функций                           | ✅     | `87d80b0`                    | `docs(repo): record stage 21 review`                     | [stage-21](reviews/stage-21.md) |
| 22   | Pickers — даты                                         | ✅     | `4b83d84`                    | `fix(date-pickers): address stage 22 review`             | [stage-22](reviews/stage-22.md) |
| 23   | Pickers — время, дата-время, гайды                     | ✅     | `59826a5`                    | `fix(date-pickers): address stage 23 review`             | [stage-23](reviews/stage-23.md) |
| 24   | Страница Forms и полная демо-форма                     | ✅     | `ad8e640`                    | `fix(forms): address stage 24 review`                    | [stage-24](reviews/stage-24.md) |
| 25   | Charts — типы графиков                                 | ✅     | `873ec94`                    | `fix(charts): address stage 25 review`                   | [stage-25](reviews/stage-25.md) |
| 26   | Charts — композиция и функции                          | ✅     | `f5d2380`                    | `fix(charts): address stage 26 review`                   | [stage-26](reviews/stage-26.md) |
| 27   | Tree View                                              | ✅     | `9dc10cc`                    | `fix(tree-view): address stage 27 review`                | [stage-27](reviews/stage-27.md) |
| 28   | Scheduler (experimental)                               | ✅     | `f564a17`                    | `fix(scheduler): address stage 28 review`                | [stage-28](reviews/stage-28.md) |
| 29   | Chat (experimental)                                    | ✅     | `f8bebfd`                    | `fix(chat): address stage 29 review`                     | [stage-29](reviews/stage-29.md) |
| 30   | Сквозное качество (SSR, a11y, бандл)                   | ✅     | `fe5082e`                    | `docs(repo): record stage 30 review`                     | [stage-30](reviews/stage-30.md) |
| 31   | NumberField (Base UI, ADR 0012)                        | ✅     | `72a7da5`                    | `fix(material): address stage 31 review`                 | [stage-31](reviews/stage-31.md) |
| 32   | Хвосты до 1.0 (триаж незакрытых задач)                 | ✅     | `ab366d4`                    | 32.1–32.5 готовы                                         |                                 |
| 33   | Релиз-кандидат 1.0.0-rc.1                              | ✅     | `chore(release): 1.0.0-rc.1` | verify, test:ng-add зелёные; ручной SSR-smoke не делался |                                 |

## Активные гейты `npm run verify`

- [x] format:check · lint · spell · typecheck · knip · test:coverage · test · build · check:package (этап 0)
- [x] test:browser (этап 2)
- [x] test:tools · check:props (этап 3)
- [x] check:catalog (этап 4)
- [x] build:docs · test:e2e (этап 4)
- [x] test:ng-add (этап 6)

## Предварительные и сквозные задачи

### Публикация в npm (напоминание пользователю обязательно)

- [ ] REL1 С этапа 23: после каждого этапа новая `0.1.0-alpha.N` (с этапа 30 — `0.1.0-beta.N`, на этапе 33 — `1.0.0-rc.1`) через тег `vX.Y.Z-alpha.N` (skill `release`); первый тег проверяет workflow, публикация с `--tag alpha`.
- [x] NPM1 (2026-12-03: `0.1.0-alpha.1` опубликована вручную, Trusted Publishing настроен; осталось проверить workflow на `0.1.0-alpha.2` и «Require two-factor…») **Напомнить пользователю о первой публикации** сразу после первого этапа, после которого библиотеку полезно ставить (план — этап 5 или 6), и повторять в конце каждого следующего этапа до подтверждения. Шаги: `npm install -g npm@latest` → `npm run build` → `npm login` → `cd dist/ngx-mui-material && npm publish --access public` (или `npm stage publish` + 2FA) → trusted publisher на npmjs.com (GitHub Actions: `mokeev1995` / `ngx-mui-material` / `release.yml`) или `npm trust github ngx-mui-material --file release.yml --repo mokeev1995/ngx-mui-material --allow-publish` → первый релиз через workflow в течение 2 дней → «Require two-factor authentication and disallow tokens». Причина: npm привязывает Trusted Publishing только к существующему пакету (D10).
- [x] NPM2 Тесты для `tools/semver-at-least.mjs` (`npm run test:tools`)

### Этап 0 — Bootstrap

- [x] 0.1 Workspace `ng new --create-application=false`
- [x] 0.2 `git init -b main`
- [x] 0.3 Библиотека `ng generate library ngx-mui-material --prefix=mui`, пример удалён
- [x] 0.4 `package.json` библиотеки: метаданные, peers, optional peers, `exports`
- [x] 0.5 Корневые зависимости (см. решение D1: runtime-зависимости ставятся при первом использовании)
- [x] 0.6 `tsconfig.json` (strict, `paths` на исходники, `jsx: react-jsx`)
- [x] 0.7 Тест-таргет, coverage-гейт 90 %, конфигурация `browser`, первый TDD-цикл (`VERSION`)
- [x] 0.8 ESLint (`ng add angular-eslint`, flat config `eslint.config.mjs`)
- [x] 0.9 Prettier, EditorConfig
- [x] 0.10 cspell (EN+RU), knip, lefthook, commitlint, publint, attw
- [x] 0.11 `.gitignore`
- [x] 0.12 README, CLAUDE, CONTRIBUTING, CHANGELOG, LICENSE, SECURITY, PLAN, ROADMAP, ADR 0001, CHECKLIST
- [x] 0.13 Скиллы, `.claude/launch.json`, `.vscode`
- [x] 0.14 GitHub Actions (`ci.yml`: quality, unit, build; `codeql.yml`), dependabot, шаблоны PR/issue. Вопрос про `gh repo create` — Q8
- [x] 0.15 `npm run verify` зелёный

### Этап 1 — Спайки

- [x] S1 Собственные props MUI через TS compiler API → ADR 0007
- [x] S2 Нативные события через хост, `MuiDomAttributes` → ADR 0002
- [x] S3 Сбор детей родителем (Tabs, FormControlLabel) → ADR 0004
- [x] S4 Контролы форм: `MuiFormControlBinding` + `FormValueControl` → ADR 0005
- [x] S5 NG-DOC + interop + MUI, пререндер с `provideReactInteropServer` → ADR 0003, 0006
- [x] S6 i18n NG-DOC (EN/RU) → ADR 0008
- [x] S7 Композиция Charts в SVG → ADR 0009
- [x] S8 DataGrid: jsdom vs chromium, `apiRef` → ADR 0010
- [x] S9 Table/List с `display: contents` и a11y → дополнение ADR 0004
- [x] S10 `ng add` из tarball → ADR 0011
- [x] 1.2 ADR 0002–0011 записаны, PLAN §1.3–1.10 обновлён при отклонениях
- [x] 1.3 Pitfalls в CLAUDE.md
- [x] 1.4 `spikes/` и временные проекты удалены

### Этап 2 — Core

- [x] `provideMui`, `withMuiTheme`, `withCssBaseline`, `withStyledEngine`, порядок провайдеров
- [x] `provideMuiScope`
- [x] `injectMuiTheme`, `muiMediaQuery`
- [-] `injectColorScheme` — перенесено на этап 17 (D7)
- [x] `MuiProps`, `MuiDomAttributes` (`MUI_DOM_ATTRIBUTES`)
- [x] `ɵcreateCollector` / `ɵprovideCollector` / `ɵinjectCollector` / `ɵcollectableChild` / `ɵrenderCollected` (на `injectReactProps`, регистрация детей, стабильные ключи)
- [x] `ɵsecondArgument`, `ɵtargetValue`, `ɵtargetChecked`
- [x] `MuiFormControlBinding`, `provideMuiValueHost`, `injectMuiFieldState`, `withMuiFormErrors`
- [x] Entry point `ngx-mui-material/testing`: `provideMuiTesting()`
- [x] `test/contract.ts`, `test/forms-contract.ts`, `test/render.ts`
- [x] TSDoc, CHANGELOG
- [x] `MUI_MANUAL_DOM_ATTRIBUTES` (D9)
- [x] `release.yml` с npm Trusted Publishing (OIDC), CI job `browser` (D10)

### Этап 3 — Dev-схематики и проверки

- [x] 3.1 Коллекция `tools/schematics` (`ng g ./tools/schematics:…`, без регистрации в `angular.json`, D12)
- [x] 3.2 `naming.cjs` + тесты таблицы R1–R5
- [x] 3.3 `props.cjs` + тесты
- [x] 3.4 Схематик `entry-point`
- [x] 3.5 Схематик `wrapper` (`--spec-only`, `--form-control`, `--collector`, `--collected-by`), проверка `tsc` сгенерированного кода
- [-] 3.6 Схематик `docs-page` — перенесён на этап 4 (нужно приложение docs, D13)
- [x] 3.7 `check-props.mjs`
- [-] 3.8 `check-catalog.mjs` — перенесён на этап 4 (нужен каталог docs, D13)
- [x] 3.9 CI: `test:tools`, `check:props` (`check:catalog` — этап 4)
- [x] 3.10 Границы entry points в ESLint (`no-restricted-imports`, накопительный список)

### Этап 4 — Документация

- [x] 4.1 `ng generate application docs` + `ng add @ng-doc/add` (Vite; Express-сервер `server.ts` удалён — сайт статический)
- [x] 4.2 SSR/prerender с `provideReactInteropServer` (S5), сборки EN/RU (`tools/build-docs.mjs`, `DOCS_LOCALE`, `dist/docs/site` + `ru/`), переключатель языка, `NG_DOC_TEXTS_RU` (S6)
- [x] 4.3 Shell: навбар (поиск, компоненты, язык, тема, GitHub), `ColorScheme` (тема NG-DOC → `withMuiTheme`), футер
- [x] 4.4 `catalog.ts` со всеми записями (83 страницы, 14 секций) + тест
- [x] 4.5 Лендинг и галерея `/components` (фильтр, превью light/dark, плашки Planned/Experimental)
- [x] 4.5a Галерея на `mui-text-field` (фильтр) — этап 7
- [x] 4.5b Карточки галереи на `mui-card`
- [x] 4.6 `/preview/:id` (маршрут на каждую запись каталога) + `docs-previews.mjs`, заглушки `planned-{light,dark}.png`
- [x] 4.7 Гайды EN+RU: написаны Installation, Supported platforms, Theming, Dark mode, sx и className, Styled engine и CSP, Passing any prop, Server rendering, Testing, FAQ, Roadmap, Changelog; заглушки с номером этапа — Usage (5), Events (5), Content and slots (5), Forms (7), Router links (18). Гайд Customization → Icons не нужен: его заменяет страница Icons (этап 10)
- [x] 4.8 Категории навигации (`docs-page` создаёт их по каталогу) + API (`ng-doc.api.ts`, scope на entry point; схематик `entry-point` добавляет новые)
- [x] 4.9 E2E: pages, a11y (axe, без поля поиска и блоков кода NG-DOC), i18n, search
- [x] 4.10 `.claude/launch.json` (`docs`, `docs-site`), CI job `docs`, `docs.yml` (деплой вручную и из release)
- [x] 4.12 Схематик `docs-page` (перенесён с 3.6)
- [x] 4.13 `check-catalog.mjs` + CI (перенесён с 3.8); проверка демо Forms выключена до этапа 24 (`FORMS_DEMO_CHECK`)
- [x] 4.11 Стили Emotion в SSR/prerender — сделано на этапе 5: серверный HTML страниц кнопок содержит `<style data-emotion="mui …">` с правилами классов MUI-элементов; `pages.e2e.ts` проверяет это для каждой готовой страницы
- [ ] 4.14 Русский полнотекстовый поиск: токенизатор Orama в NG-DOC английский и отбрасывает кириллицу (`NgDocDefaultSearchEngine` принимает `stemmer`, но не `language`). Варианты: issue/PR в NG-DOC или свой search engine — решает пользователь. E2E-тест помечен `fixme`

### Этап 6 — `ng add`

- [x] 6.1 `projects/ngx-mui-material/schematics` (`collection.json`, `ng-add`, `schema.json`, `versions.ts`)
- [x] 6.2 `build:schematics` (`tools/build-schematics.mjs`, D20), поля `schematics`/`ng-add` в `package.json`
- [x] 6.3 `tools/ng-add-smoke.mjs`
- [x] 6.4 CI job `ng-add`, `test:ng-add` в verify
- [x] 6.5 Гайд Installation, README quick start через `ng add`
- [x] Опция `packages`: `x-data-grid` (этап 20, готово) · `x-date-pickers` + `dateAdapter` (22) · `x-charts` (25) · `x-tree-view` (27) · `x-scheduler` (28) · `x-chat` (29) · `lab` (19, если подтверждён)

### Этап 18 — Router

- [x] `MuiRouterLink` (`muiRouterLink`) + `muiRouterLinkActive` (`aria-current`, `selected`)
- [x] Поддержка на: button, link, list-item-button, menu-item, tab, bottom-navigation-action, fab, icon-button, card-action-area, pagination-item (тесты: button, icon-button, fab, link, list-item-button, tab, bottom-navigation-action; остальные — тот же `ButtonBase`)
- [x] Гайд Router links, демо в Breadcrumbs, Tabs, List, BottomNavigation

### Этап 24 — Страница Forms

- [x] 24.1 `FakeRegistrationApi` + тесты
- [x] 24.2 `registration-fields.ts`: опции, сообщения EN/RU, валидаторы + тесты
- [x] 24.3 Три реализации (Signal / Reactive / template-driven) + панель управления
- [x] 24.4 Сценарии 1–14 (8–13 — текст с кодом, живое демо — главная форма; 14 — Transfer List)
- [x] 24.5 Сводка ошибок, `focusFirstInvalid`
- [x] 24.6 EN/RU; без превью и записи каталога: Forms — гайд, а не компонент (каталог описывает компоненты)
- [x] 24.7 `forms.e2e.ts`
- [x] 24.8 Проверка «каждый контрол в главном демо» в `check:catalog`

### Этап 30 — Сквозное качество

Решение пользователя (2026-12-04): с этапа 30 релизы идут с тегом `beta` (`0.1.0-beta.1` после этапа 30), на этапе 31 (последнем) выходит `1.0.0-rc.1` с тегом `rc`. `release.yml` берёт dist-tag из суффикса версии, менять его не нужно.

- [x] 30.1 SSR (по ADR 0006), SSR формы: `ssr.e2e.ts` (отдельный `ssr-app` не понадобился)
- [x] 30.2 a11y по всем страницам; проверено 2026-12-04: нарушения остаются в тех же версиях (scheduler beta.17, chat alpha.23, latest на npm не новее), исключения сохранены (вернуть в проверку мини-календарь и all-day ячейки Event Calendar, исключённые на этапе 28: нарушения в `@mui/x-scheduler` 9 beta; и список бесед Chat, исключённый на этапе 29: `aria-input-field-name` в `@mui/x-chat` 9 alpha)
- [x] 30.3 Бандл и tree-shaking: `tools/bundle-report.mjs`, проверка в `test:ng-add` (бюджет 220 КБ gzip, одна кнопка ≈ 190 КБ)
- [x] 30.4 Compat-матрица, Supported platforms, `test:ng-add` на 22 и latest (матрица CI)
- [x] 30.5 Гайды без заглушек, FAQ

### Этап 31 — NumberField

Решение пользователя (2026-12-04): `mui-number-field` делаем до релиза отдельным этапом. `@mui/material` 9.6 не экспортирует `NumberField`: страница MUI показывает рецепт на `@base-ui/react/number-field` со стилями MUI, поэтому, как Menubar (ADR 0012), React-часть — наши компоненты над Base UI.

- [x] 31.1 Spec (контракт формы: `[(value)]`, Reactive Forms, `ngModel`, Signal Forms; `number | null`; min/max/step; ввод 20 символов подряд не теряется) → red
- [x] 31.2 `internal/number-field-view.ts` (Base UI `NumberField` + `FormControl`/`OutlinedInput`/`InputLabel`/`FormHelperText`/кнопки ± MUI) и `MuiNumberField` в отдельной точке входа `ngx-mui-material/number-field` (иначе `material` требовал бы необязательный peer `@base-ui/react`)
- [x] 31.3 Страница EN + RU, демо по разделам MUI, playground, превью, каталог, пример в Forms
- [x] 31.4 `check:props`, CHANGELOG, `verify`, ревью, релиз `0.1.0-beta.2`

### Этап 32 — Хвосты до 1.0 (триаж от 2026-12-04)

Решение пользователя (2026-12-04): всё, что упущено в реализации до `1.0.0`, нужно сделать. Разбор каждой незакрытой галочки (`[ ]`):

**Закрыто, галочка устарела:** гайды Getting started / Customization / Integration / FAQ / Roadmap / Changelog (страницы есть с этапа 30), `select` у TextField (компонент готов, не хватает демо и текста в доке).

**Делаем в этапе 31 (по подэтапам, после каждого — `beta.N`):**

- [x] 32.1 Корректность: Select — текст выбранного пункта при SSR/до гидратации (ревью этапа 9, №2); Divider с текстом — синхронное определение содержимого, расхождение при SSR (ревью этапа 11, №2); локализация текстов библиотеки (`aria-label` индикатора `pending`)
- [x] 32.2 Документация: текст «select придёт в этапе 9» на странице TextField устарел; демо Select у TextField; галерея `/components` на `mui-text-field` (4.5a)
- [x] 32.3 Отложенные демо Material, которые раньше ждали `Fade`/`Collapse`/`Menu`/`Drawer`/`Icon`/Router (строки «Отложено» этапов 9–17: Checkbox/Switch/Slider/Rating, Select/Autocomplete/Transfer List, Chip/Tooltip/Divider/Typography, List/Table, Dialog/Alert/Snackbar/Progress/Skeleton, Accordion/App Bar/Card/Paper, Drawer/Pagination/Breadcrumbs/Link/Bottom Navigation, Menu/Tabs/Stepper/Speed Dial, Grid/ImageList/Container, Popover/Modal/Popper/Transitions, Icons)
- [x] 32.4 Документация MUI X (сделано: Timezones, Shortcuts, Opening button, Tree View Accessibility, Scheduler Timezones/Editions, Chat Backend; остальное — «не делаем в 1.0», выбираем по обращениям): Date Pickers (Pro-плашки, lifecycle, shortcuts, accessibility, UTC/timezones, calendar systems, custom layout/field/opening button), Charts (разделы MUI), Tree View (accessibility, item customization), Scheduler (overview, timezones, accessibility, диалог события, Premium-плашки), Chat (обзор, компоненты, backend, customization, hooks)
- [x] 32.5 Transfer List: страница `transfer-list` (рецепт из `List`, `Checkbox`, `Button`; строка таблицы этапа 9 — ⬜ по всем колонкам, в Forms уже есть демо «свой контрол»); Ограничения собираемых детей (только `click`): оставить как задокументированное (ADR 0004), проверить, что оно описано в гайде Content and slots

**Не делаем в 1.0 (с причиной):**

- [-] 4.14 Русский полнотекстовый поиск: ограничение NG-DOC (токенизатор Orama), решает пользователь
- [-] Pro/Premium (P0–P6): запланированы после 1.0 (раздел ниже)
- [-] Бэклог (CDK harnesses, сервисы диалогов, `ng update`, visual regression, `release-please`, `size-limit`): решает пользователь

**После `1.0.0`:** все работы идут в отдельных ветках с pull request в `main`, `main` защищается (required checks CI, PR-review, linear history; команда — в CONTRIBUTING). Защита включается сразу после стабильного релиза, не раньше: пока релизы пушатся в `main` напрямую.

### Этап 33 — Релиз-кандидат `1.0.0-rc.1`

- [x] verify · версия `1.0.0-rc.1` · CHANGELOG · `test:ng-add` + ручной smoke CSR/SSR · `chore(release): 1.0.0-rc.1`
- [x] tag `v1.0.0-rc.1` → push → publish с `--tag rc` → деплой docs (стабильная `1.0.0` — отдельным решением пользователя)

## Компоненты

### Этап 5 — Material — Inputs: кнопки (`ngx-mui-material/material`)

| Экспорт              | Страница                 | Селектор                  | Children          | Spec | Wrapper | Props | Контрол    | В Forms | EN  | RU  | Demos           | Preview | Статус  |
| -------------------- | ------------------------ | ------------------------- | ----------------- | ---- | ------- | ----- | ---------- | ------- | --- | --- | --------------- | ------- | ------- |
| MuiButton            | `button`                 | `mui-button`              | —                 | ✅   | ✅      | ✅    | ➖         | ➖      | ✅  | ✅  | 13/15           | ✅      | ✅ done |
| MuiIconButton        | `button`                 | `mui-icon-button`         | —                 | ✅   | ✅      | ✅    | ➖         | ➖      | ✅  | ✅  | (button)        | ✅      | ✅ done |
| MuiButtonBase        | `button`                 | `mui-button-base`         | —                 | ✅   | ✅      | ✅    | ➖         | ➖      | ✅  | ✅  | (button)        | ✅      | ✅ done |
| MuiButtonGroup       | `button-group`           | `mui-button-group`        | context + позиция | ✅   | ✅      | ✅    | ➖         | ➖      | ✅  | ✅  | 6/7             | ✅      | ✅ done |
| MuiFab               | `floating-action-button` | `mui-fab`                 | —                 | ✅   | ✅      | ✅    | ➖         | ➖      | ✅  | ✅  | 2/3             | ✅      | ✅ done |
| MuiToggleButton      | `toggle-button`          | `mui-toggle-button`       | —                 | ✅   | ✅      | ✅    | ➖         | ➖      | ✅  | ✅  | (toggle-button) | ✅      | ✅ done |
| MuiToggleButtonGroup | `toggle-button`          | `mui-toggle-button-group` | context + позиция | ✅   | ✅      | ✅    | `value` ✅ | ✅      | ✅  | ✅  | 8/8             | ✅      | ✅ done |

Задачи этапа 5:

- [x] Entry point `ngx-mui-material/material`; аудит детей: `ButtonGroup` и `ToggleButtonGroup` считают детей только ради классов first/middle/last, остальное — через контекст. Решение — D16
- [x] Демо по разделам MUI, страницы EN/RU, playground, превью light/dark; в docs подключён `@mui/icons-material` (иконки через `<react-component>` до `mui-icon` на этапе 10)
- [x] Гайды Usage, Events and two-way binding, Content and slots (EN/RU)
- [x] README: быстрый старт (ручная установка)
- [x] 4.11 (стили Emotion в пререндере) — см. этап 4
- [x] Отложенные разделы MUI: Button → Third-party routing library (текст про `muiRouterLink`); Button Group → Split button (демо); FAB → Animation (демо) — этап 32

### Этап 7 — Material — Inputs: текстовые поля (`ngx-mui-material/material`)

| Экспорт             | Страница            | Селектор                | Children | Spec | Wrapper | Props | Контрол    | В Forms | EN  | RU  | Demos                   | Preview | Статус  |
| ------------------- | ------------------- | ----------------------- | -------- | ---- | ------- | ----- | ---------- | ------- | --- | --- | ----------------------- | ------- | ------- |
| MuiTextField        | `text-field`        | `mui-text-field`        | —        | ✅   | ✅      | ✅    | `value` ✅ | ✅      | ✅  | ✅  | 12/13 (Select — этап 9) | ✅      | ✅ done |
| MuiFormControl      | `text-field`        | `mui-form-control`      | context  | ✅   | ✅      | ✅    | ➖         | ➖      | ✅  | ✅  | (text-field)            | ✅      | ✅ done |
| MuiFormHelperText   | `text-field`        | `mui-form-helper-text`  | —        | ✅   | ✅      | ✅    | ➖         | ➖      | ✅  | ✅  | (text-field)            | ✅      | ✅ done |
| MuiInputLabel       | `text-field`        | `mui-input-label`       | —        | ✅   | ✅      | ✅    | ➖         | ➖      | ✅  | ✅  | (text-field)            | ✅      | ✅ done |
| MuiInputAdornment   | `text-field`        | `mui-input-adornment`   | —        | ✅   | ✅      | ✅    | ➖         | ➖      | ✅  | ✅  | (text-field)            | ✅      | ✅ done |
| MuiInputBase        | `text-field`        | `mui-input-base`        | —        | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | (text-field)            | ✅      | ✅ done |
| MuiInput            | `text-field`        | `mui-input`             | —        | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | (text-field)            | ✅      | ✅ done |
| MuiFilledInput      | `text-field`        | `mui-filled-input`      | —        | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | (text-field)            | ✅      | ✅ done |
| MuiOutlinedInput    | `text-field`        | `mui-outlined-input`    | —        | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | (text-field)            | ✅      | ✅ done |
| MuiTextareaAutosize | `textarea-autosize` | `mui-textarea-autosize` | —        | ✅   | ✅      | ✅    | `value` ✅ | ✅      | ✅  | ✅  | 3/3                     | ✅      | ✅ done |
| MuiNumberField      | `number-field`      | `mui-number-field`      | —        | ✅   | ✅      | ✅    | `value` ✅ | ✅      | ✅  | ✅  | 5/5                     | ✅      | ✅ done |

Задачи этапа 7:

- [x] Аудит детей: `FormControl` — контекст для вложенных `InputLabel`/`FormHelperText`/`Input*`; `React.Children` читает только для начального `filled`/`adornedStart` в SSR. Остальные — без детей
- [x] Контролы формы: `TextField`, `InputBase`, `Input`, `FilledInput`, `OutlinedInput`, `TextareaAutosize` (`value`, 9 сценариев контракта кроме «в Forms»). Явные `error`/`helperText` сильнее автоматических; `pending` — индикатор после end adornment; `readonly`; `id`/`aria-*` — на нативный `<input>` (D9)
- [x] `startAdornment`/`endAdornment` у `TextField` — строка или `<ng-template reactSlot>`; у семейства `InputBase` — те же props MUI (D21)
- [x] `MuiNumberField` (этап 31): в `@mui/material` 9.6 нет компонента (страница MUI — рецепт на Base UI); делается отдельным этапом 31 по образцу Menubar (ADR 0012)
- [x] `MuiFormLabel` сделан здесь (этап 8: страница `radio-group`)
- [x] Тест «быстрый ввод 20 символов не теряется»; контекст `FormControl`
- [x] Гайд Forms v1: разделы 1–7 (`[(value)]`, Signal Forms, Reactive, template-driven, сообщения, `showWhen`, disabled/readonly) с живыми демо, EN/RU; docs-приложение подключает `withMuiFormErrors`
- [x] Тексты библиотеки (`aria-label` индикатора `pending`) — локализуются через `withMuiFormErrors({ pendingLabel })`
- [x] `select`-режим TextField — раздел «Select» страницы Text Field
- [x] TextField/Input* в главном демо Forms (этап 24)

### Этап 8 — Material — Inputs: выбор (`ngx-mui-material/material`)

| Экспорт             | Страница      | Селектор                 | Children                                           | Spec | Wrapper | Props | Контрол      | В Forms | EN  | RU  | Demos         | Preview | Статус  |
| ------------------- | ------------- | ------------------------ | -------------------------------------------------- | ---- | ------- | ----- | ------------ | ------- | --- | --- | ------------- | ------- | ------- |
| MuiCheckbox         | `checkbox`    | `mui-checkbox`           | collect (в `form-control-label`)                   | ✅   | ✅      | ✅    | `checked` ✅ | ✅      | ✅  | ✅  | 11/11         | ✅      | ✅ done |
| MuiFormControlLabel | `checkbox`    | `mui-form-control-label` | collect                                            | ✅   | ✅      | ✅    | ➖           | ➖      | ✅  | ✅  | (checkbox)    | ✅      | ✅ done |
| MuiFormGroup        | `checkbox`    | `mui-form-group`         | —                                                  | ✅   | ✅      | ✅    | ➖           | ➖      | ✅  | ✅  | (checkbox)    | ✅      | ✅ done |
| MuiRadio            | `radio-group` | `mui-radio`              | collect (в `form-control-label`) + контекст группы | ✅   | ✅      | ✅    | ➖           | ➖      | ✅  | ✅  | (radio-group) | ✅      | ✅ done |
| MuiRadioGroup       | `radio-group` | `mui-radio-group`        | context                                            | ✅   | ✅      | ✅    | `value` ✅   | ✅      | ✅  | ✅  | 8/10          | ✅      | ✅ done |
| MuiFormLabel        | `radio-group` | `mui-form-label`         | —                                                  | ✅   | ✅      | ✅    | ➖           | ➖      | ✅  | ✅  | (radio-group) | ✅      | ✅ done |
| MuiSwitch           | `switch`      | `mui-switch`             | collect (в `form-control-label`)                   | ✅   | ✅      | ✅    | `checked` ✅ | ✅      | ✅  | ✅  | 9/9           | ✅      | ✅ done |
| MuiSlider           | `slider`      | `mui-slider`             | —                                                  | ✅   | ✅      | ✅    | `value` ✅   | ✅      | ✅  | ✅  | 12/15         | ✅      | ✅ done |
| MuiRating           | `rating`      | `mui-rating`             | —                                                  | ✅   | ✅      | ✅    | `value` ✅   | ✅      | ✅  | ✅  | 6/7           | ✅      | ✅ done |

Задачи этапа 8:

- [x] Аудит детей: `FormControlLabel` клонирует `control` — собирает ребёнка (`mui-checkbox`/`mui-switch`/`mui-radio`, ADR 0004); `Radio` берёт значение из контекста `RadioGroup`; остальные — без детей
- [x] Контролы формы: `Checkbox` и `Switch` (`checked`), `RadioGroup`, `Slider`, `Rating` (`value`, 9 сценариев контракта кроме «в Forms»); `formControlName` на `mui-checkbox` внутри `mui-form-control-label` (тест); радио в `@for` (тест)
- [x] `id` → на нативный `<input>`, `aria-*`/`title`/`tabindex` → в `slotProps.input` (D9, D22)
- [x] `disabled` формы доходит до радио группы (`RadioGroup` в MUI не имеет `disabled`): React-контекст в `internal/toggle-input.ts` (D22)
- [x] Демо по разделам MUI, страницы EN/RU, playground, превью light/dark для 5 страниц
- [x] Checkbox/Switch/Slider — готово на этапе 32
- [ ] Rating — «Radio group» (нужен свой `IconContainer`, то есть React-компонент; не сделано)
- [x] Контролы в главном демо Forms (этап 24)

### Этап 9 — Material — Inputs: Select и Autocomplete (`ngx-mui-material/material`)

| Экспорт                                | Страница        | Селектор            | Children                           | Spec | Wrapper | Props | Контрол    | В Forms | EN  | RU  | Demos          | Preview | Статус  |
| -------------------------------------- | --------------- | ------------------- | ---------------------------------- | ---- | ------- | ----- | ---------- | ------- | --- | --- | -------------- | ------- | ------- |
| MuiSelect                              | `select`        | `mui-select`        | collect (`mui-menu-item`)          | ✅   | ✅      | ✅    | `value` ✅ | ✅      | ✅  | ✅  | 10/10          | ✅      | ✅ done |
| MuiNativeSelect                        | `select`        | `mui-native-select` | data (`options`)                   | ✅   | ✅      | ✅    | `value` ✅ | ✅      | ✅  | ✅  | (select)       | ✅      | ✅ done |
| MuiMenuItem                            | `select`        | `mui-menu-item`     | collect (в `select`, `text-field`) | ✅   | ✅      | ✅    | ➖         | ➖      | ✅  | ✅  | (select)       | ✅      | ✅ done |
| MuiAutocomplete                        | `autocomplete`  | `mui-autocomplete`  | data (`options`)                   | ✅   | ✅      | ✅    | `value` ✅ | ✅      | ✅  | ✅  | 15/17          | ✅      | ✅ done |
| createFilterOptions (re-export)        | `autocomplete`  | ➖                  | ➖                                 | ➖   | ➖      | ➖    | ➖         | ➖      | ✅  | ✅  | (autocomplete) | ➖      | ✅ done |
| Transfer List (рецепт своего контрола) | `transfer-list` | ➖                  | ➖                                 | ➖   | ➖      | ➖    | ➖         | ➖      | ✅  | ✅  | (page)         | ✅      | ✅ done |

Задачи этапа 9:

- [x] Аудит детей: `Select` клонирует `children` (`value`, `selected`, `onClick`) — `mui-select` собирает `mui-menu-item` (ADR 0004); `TextField` в режиме `select` собирает их же (`select`-режим TextField, демо «Select»)
- [x] `ɵrenderCollected` не затирает `props.children` ребёнка, когда у того нет шаблона содержимого (тест в `collector.spec.ts`)
- [x] Содержимое пункта (`ng-content`) живёт только в одном месте, а `Select` рисует пункт дважды (меню и поле): меню получает живой шаблон, поле — текст пункта, прочитанный один раз (`internal/select-items.ts`, D23)
- [x] Контролы формы: `Select` (`value`, массив с `multiple`), `NativeSelect` (`value`), `Autocomplete` (`value`: вариант, массив с `multiple`, строка с `freeSolo`); `touch` по blur; ошибка и `helperText` формы доходят до поля ввода Autocomplete
- [x] `NativeSelect`: варианты данными (`options`), нативный `<select>` принимает только настоящие `<option>`
- [x] `Autocomplete`: `renderInput` по умолчанию — `TextField` (`label`, `placeholder`, `helperText`, `error`, `variant`); `renderOption` через `<ng-template #option>`; `(inputChange)` вместо `inputValue`-model (смена uncontrolled→controlled)
- [x] `createFilterOptions` реэкспортирован
- [x] Демо по разделам MUI, страницы EN/RU, playground, превью light/dark для `select` и `autocomplete`
- [x] Select/Autocomplete: Fixed options, Checkboxes, Search as you type, Custom filter, Country select, Select Customization — этап 32
- [ ] Select — Grouping (`ListSubheader`; нужен коллектор у `mui-select`); Autocomplete — Virtualization (нужен `react-window`, он не установлен) и Hint (нужен перехват клавиш в `renderInput`)
- [x] Transfer List — страница-рецепт из `List`, `Checkbox`, `Button` (этап 32)
- [x] Текст выбранного пункта читается синхронно, один раз: при SSR он есть в разметке (этап 32); динамический текст — через `renderValue`
- [x] Контролы в главном демо Forms (этап 24)

### Этап 10 — Material — Data display I (`ngx-mui-material/material`)

| Экспорт                  | Страница         | Селектор           | Children                               | Spec | Wrapper | Props | Контрол | В Forms | EN  | RU  | Demos    | Preview | Статус  |
| ------------------------ | ---------------- | ------------------ | -------------------------------------- | ---- | ------- | ----- | ------- | ------- | --- | --- | -------- | ------- | ------- |
| MuiAvatar                | `avatar`         | `mui-avatar`       | collect (в `avatar-group`)             | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 8/8      | ✅      | ✅ done |
| MuiAvatarGroup           | `avatar`         | `mui-avatar-group` | collect (`mui-avatar`)                 | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (avatar) | ✅      | ✅ done |
| MuiBadge                 | `badge`          | `mui-badge`        | context (один элемент)                 | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 7/7      | ✅      | ✅ done |
| MuiChip                  | `chip`           | `mui-chip`         | slots (`avatar`, `icon`, `deleteIcon`) | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 9/9      | ✅      | ✅ done |
| MuiDivider               | `divider`        | `mui-divider`      | —                                      | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 4/4      | ✅      | ✅ done |
| MuiIcon                  | `icons`          | `mui-icon`         | —                                      | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 5/5      | ✅      | ✅ done |
| MuiSvgIcon               | `icons`          | `mui-svg-icon`     | data (`path`)                          | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (icons)  | ✅      | ✅ done |
| MuiIcon (Material Icons) | `material-icons` | ➖                 | ➖                                     | ➖   | ➖      | ➖    | ➖      | ➖      | ✅  | ✅  | 1/1      | ✅      | ✅ done |
| MuiTooltip               | `tooltip`        | `mui-tooltip`      | свой якорь `<span>`                    | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 12/12    | ✅      | ✅ done |
| MuiTypography            | `typography`     | `mui-typography`   | —                                      | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 4/5      | ✅      | ✅ done |

Задачи этапа 10:

- [x] Аудит детей: `AvatarGroup` клонирует детей (`className`, `variant`) — `mui-avatar-group` собирает `mui-avatar` (ADR 0004); `Chip` клонирует `avatar`/`icon`/`deleteIcon` — шаблоны `reactSlot`; `Tooltip` клонирует единственного ребёнка — свой якорь `<span>` (`internal/tooltip-anchor.ts`)
- [x] `Chip`: вход `deletable` — MUI показывает иконку удаления при любом `onDelete`, а выход обёртки подключён всегда
- [x] `SvgIcon`: форма задаётся входом `path` — содержимое, проецируемое в `<svg>`, превращается в HTML-узлы и не рисуется
- [x] `Tooltip`: атрибуты `id`/`aria-*` идут на якорь (`MUI_MANUAL_DOM_ATTRIBUTES`), `title` — текст подсказки (строка или `reactSlot="title"`)
- [x] Шрифт Material Icons для документации — `@fontsource/material-icons` (devDependency) и класс `.material-icons` в `styles.scss`
- [x] Avatar — запасные варианты MUI (первая буква `alt`, иконка человека) работают: `ɵcollectableChild` один раз после первого рендера (после каждого — с `[watchContent]="true"`, по умолчанию выключено ради производительности) проверяет, даёт ли шаблон содержимое, и без него не передаёт `children` (ревью этапа 10, №1; PR в `ngx-react-interop` не нужен: комментарии-якоря там намеренно считаются содержимым ради позднего `@if`; здесь содержимое — элементы и непустой текст)
- [x] Chip — Multiline chip и Customization (этап 32)
- [ ] Chip — шаблоны `avatar`/`icon` не получают класс `MuiChip-avatar`/`MuiChip-icon` (отступы и размер задаёт пользователь)
- [x] Divider — «List dividers» выполнен на этапе 11 (`mui-divider` внутри `mui-list`)
- [x] Divider — готово на этапе 32; Typography — «Theme» (раздел со ссылкой на Theming) и «Variant mapping»
- [x] Tooltip — демо Transitions, Triggers, Distance и Customization сделаны на этапе 32
- [x] Icons — Font Awesome и Create SvgIcon (разделы страницы Icons)
- [ ] Material Icons — полный поиск по каталогу (в демо подборка из 40 иконок; весь каталог `@mui/icons-material` слишком тяжёл для бандла страницы)

### Этап 11 — Material — Data display II (`ngx-mui-material/material`)

| Экспорт            | Страница | Селектор               | Children                                                               | Spec | Wrapper | Props | Контрол | В Forms | EN  | RU  | Demos   | Preview | Статус  |
| ------------------ | -------- | ---------------------- | ---------------------------------------------------------------------- | ---- | ------- | ----- | ------- | ------- | --- | --- | ------- | ------- | ------- |
| MuiList            | `list`   | `mui-list`             | collect (`mui-list-item`, `-item-button`, `-subheader`, `mui-divider`) | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 11/14   | ✅      | ✅ done |
| MuiListItem        | `list`   | `mui-list-item`        | collect (в `mui-list`) + граница; `#secondaryAction`                   | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (list)  | (page)  | ✅ done |
| MuiListItemButton  | `list`   | `mui-list-item-button` | collect (в `mui-list`) + граница                                       | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (list)  | (page)  | ✅ done |
| MuiListItemIcon    | `list`   | `mui-list-item-icon`   | context                                                                | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (list)  | (page)  | ✅ done |
| MuiListItemAvatar  | `list`   | `mui-list-item-avatar` | context                                                                | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (list)  | (page)  | ✅ done |
| MuiListItemText    | `list`   | `mui-list-item-text`   | context                                                                | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (list)  | (page)  | ✅ done |
| MuiListSubheader   | `list`   | `mui-list-subheader`   | collect (в `mui-list`)                                                 | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (list)  | (page)  | ✅ done |
| MuiTable           | `table`  | `mui-table`            | collect (head/body/footer)                                             | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 9/14    | ✅      | ✅ done |
| MuiTableContainer  | `table`  | `mui-table-container`  | —                                                                      | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (table) | (page)  | ✅ done |
| MuiTableHead       | `table`  | `mui-table-head`       | collect (в table) + collect (rows)                                     | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (table) | (page)  | ✅ done |
| MuiTableBody       | `table`  | `mui-table-body`       | collect (в table) + collect (rows)                                     | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (table) | (page)  | ✅ done |
| MuiTableFooter     | `table`  | `mui-table-footer`     | collect (в table) + collect (rows)                                     | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (table) | (page)  | ✅ done |
| MuiTableRow        | `table`  | `mui-table-row`        | collect (в секции) + collect (cells)                                   | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (table) | (page)  | ✅ done |
| MuiTableCell       | `table`  | `mui-table-cell`       | collect (в row)                                                        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (table) | (page)  | ✅ done |
| MuiTablePagination | `table`  | `mui-table-pagination` | collect (в row)                                                        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (table) | (page)  | ✅ done |
| MuiTableSortLabel  | `table`  | `mui-table-sort-label` | —                                                                      | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (table) | (page)  | ✅ done |

Задачи этапа 11:

- [x] Аудит детей: у `List`/`Table` MUI не клонирует детей, но DOM-структура важна (`ul > li`, `table > thead > tr > td`, ADR 0004, S9): `mui-list` собирает строки (`mui-list-item`, `-item-button`, `-subheader`, `mui-divider`), таблица — в три уровня (table → head/body/footer → row → cell/pagination); `ListItemIcon`/`Avatar`/`Text`, `TableContainer`, `TableSortLabel` — обычные обёртки
- [x] `ɵcollectableChild`: граница (`skipSelf` + провайдер токена `null` у элемента) — `mui-list-item-button` внутри `mui-list-item` монтируется сам; `click` собираемого ребёнка передаётся в `(click)` на нём; проверка содержимого — опция `probe` (нужна только Avatar и Divider), иначе шаблон рисуется всегда
- [x] `mui-divider` внутри `mui-list` — собираемый ребёнок (`component="li"` даёт `ul > li`)
- [x] `mui-list-item`: действие в конце — `<ng-template #secondaryAction>` (у собираемого ребёнка нет `reactSlot`)
- [x] `mui-table-cell`: входы `colSpan` и `rowSpan`
- [x] Демо List: Basic, Nested, Folder, Selected, Checkbox, Sticky subheader, Dividers; Table: Basic, Dense, Sorting, Pagination, Sticky header, Spanning
- [x] `mui-divider` и `mui-avatar` проверяют содержимое шаблона и на сервере (синхронно, один раз; этап 32)
- [x] List — Interactive; Switch list, Align items, Gutters, Customization; Table — Column grouping, Selecting, Customization (этап 32)
- [ ] List — Virtualized (нужен `react-window`); Table — Collapsible row (`Collapse` внутри строки не рисуется коллектором), Virtualized, Data table
- [ ] На собираемых детях работает только `click` (остальные нативные события не передаются); в родителе-коллекторе рисуются только собираемые дети (ограничение ADR 0004)
- [x] Transfer List — готово на этапе 32
- [ ] Select — Grouping через `mui-list-subheader` (нужен коллектор у `mui-select`)

### Этап 12 — Material — Feedback (`ngx-mui-material/material`)

| Экспорт              | Страница   | Селектор                  | Children | Spec | Wrapper | Props | Контрол | В Forms | EN  | RU  | Demos      | Preview | Статус  |
| -------------------- | ---------- | ------------------------- | -------- | ---- | ------- | ----- | ------- | ------- | --- | --- | ---------- | ------- | ------- |
| MuiAlert             | `alert`    | `mui-alert`               | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 7/7        | ✅      | ✅ done |
| MuiAlertTitle        | `alert`    | `mui-alert-title`         | context  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (alert)    | (page)  | ✅ done |
| MuiBackdrop          | `backdrop` | `mui-backdrop`            | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 2/2        | ✅      | ✅ done |
| MuiDialog            | `dialog`   | `mui-dialog`              | portal   | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 10/10      | ✅      | ✅ done |
| MuiDialogTitle       | `dialog`   | `mui-dialog-title`        | context  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (dialog)   | (page)  | ✅ done |
| MuiDialogContent     | `dialog`   | `mui-dialog-content`      | context  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (dialog)   | (page)  | ✅ done |
| MuiDialogContentText | `dialog`   | `mui-dialog-content-text` | context  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (dialog)   | (page)  | ✅ done |
| MuiDialogActions     | `dialog`   | `mui-dialog-actions`      | context  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (dialog)   | (page)  | ✅ done |
| MuiCircularProgress  | `progress` | `mui-circular-progress`   | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 5/8        | ✅      | ✅ done |
| MuiLinearProgress    | `progress` | `mui-linear-progress`     | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (progress) | (page)  | ✅ done |
| MuiSkeleton          | `skeleton` | `mui-skeleton`            | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 4/5        | ✅      | ✅ done |
| MuiSnackbar          | `snackbar` | `mui-snackbar`            | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 7/7        | ✅      | ✅ done |
| MuiSnackbarContent   | `snackbar` | `mui-snackbar-content`    | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (snackbar) | (page)  | ✅ done |

Задачи этапа 12:

- [x] `naming.cjs`: колбэки переходов `onEnter`/`onExit` → выходы `enterStart`/`exitStart` (`enter`/`exit` — входы Transition из react-transition-group)
- [x] `MuiAlert`: вход `closable` (MUI показывает кнопку закрытия при любом `onClose`, а `(closed)` привязан всегда)
- [x] `MuiDialog`: портал в `body`, `(closed)` с причиной, вложенные обёртки видят тему (тест), `fullScreen` + `muiMediaQuery`, форма в диалоге (Reactive Forms)
- [x] `MuiSnackbar`: `(closed)` с причиной (`timeout`), очередь сообщений (демо)
- [x] Dialog Transitions/Customization/Choices, Alert Transition, Snackbar Transitions и FAB, Progress Delay и Interactive integration, Skeleton YouTube и Facebook — этап 32
- [ ] Draggable-диалог (нужен `react-draggable`, он не установлен)

### Этап 13 — Material — Surfaces (`ngx-mui-material/material`)

| Экспорт             | Страница    | Селектор                | Children | Spec | Wrapper | Props | Контрол | В Forms | EN  | RU  | Demos       | Preview | Статус  |
| ------------------- | ----------- | ----------------------- | -------- | ---- | ------- | ----- | ------- | ------- | --- | --- | ----------- | ------- | ------- |
| MuiAccordion        | `accordion` | `mui-accordion`         | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 7/7         | ✅      | ✅ done |
| MuiAccordionSummary | `accordion` | `mui-accordion-summary` | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (accordion) | (page)  | ✅ done |
| MuiAccordionDetails | `accordion` | `mui-accordion-details` | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (accordion) | (page)  | ✅ done |
| MuiAccordionActions | `accordion` | `mui-accordion-actions` | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (accordion) | (page)  | ✅ done |
| MuiAppBar           | `app-bar`   | `mui-app-bar`           | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 4/4         | ✅      | ✅ done |
| MuiToolbar          | `app-bar`   | `mui-toolbar`           | context  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (app-bar)   | (page)  | ✅ done |
| MuiCard             | `card`      | `mui-card`              | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 6/6         | ✅      | ✅ done |
| MuiCardHeader       | `card`      | `mui-card-header`       | context  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (card)      | (page)  | ✅ done |
| MuiCardMedia        | `card`      | `mui-card-media`        | context  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (card)      | (page)  | ✅ done |
| MuiCardContent      | `card`      | `mui-card-content`      | context  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (card)      | (page)  | ✅ done |
| MuiCardActions      | `card`      | `mui-card-actions`      | context  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (card)      | (page)  | ✅ done |
| MuiCardActionArea   | `card`      | `mui-card-action-area`  | context  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (card)      | (page)  | ✅ done |
| MuiPaper            | `paper`     | `mui-paper`             | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 2/2         | ✅      | ✅ done |

- [x] App Bar — Fixed placement, Hide on scroll, Back to top; Card — UI controls и Complex interaction; Accordion Customization/Transition — этап 32
- [ ] App Bar — демо с Drawer и Enable color on dark; Paper — Elevation в dark mode

### Этап 14 — Material — Navigation I (`ngx-mui-material/material`)

| Экспорт                   | Страница            | Селектор                       | Children | Spec | Wrapper | Props | Контрол | В Forms | EN  | RU  | Demos               | Preview | Статус  |
| ------------------------- | ------------------- | ------------------------------ | -------- | ---- | ------- | ----- | ------- | ------- | --- | --- | ------------------- | ------- | ------- |
| MuiBottomNavigation       | `bottom-navigation` | `mui-bottom-navigation`        | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 3/3                 | ✅      | ✅ done |
| MuiBottomNavigationAction | `bottom-navigation` | `mui-bottom-navigation-action` | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (bottom-navigation) | (page)  | ✅ done |
| MuiBreadcrumbs            | `breadcrumbs`       | `mui-breadcrumbs`              | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 5/5                 | ✅      | ✅ done |
| MuiLink                   | `link`              | `mui-link`                     | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 5/5                 | ✅      | ✅ done |
| MuiPagination             | `pagination`        | `mui-pagination`               | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 5/5                 | ✅      | ✅ done |
| MuiPaginationItem         | `pagination`        | `mui-pagination-item`          | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (pagination)        | (page)  | ✅ done |
| MuiDrawer                 | `drawer`            | `mui-drawer`                   | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 6/6                 | ✅      | ✅ done |
| MuiSwipeableDrawer        | `drawer`            | `mui-swipeable-drawer`         | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (drawer)            | (page)  | ✅ done |

- Breadcrumbs собирает `mui-link` и `mui-typography` (`BREADCRUMBS_CHILD`); `MuiTypography` стал собираемым ребёнком (вне крошек монтируется сам, как `MuiAvatar`). Жесты `mui-swipeable-drawer` проверены в `swipeable-drawer.browser.spec.ts`.
- [x] Drawer — Persistent, Mini variant, Clipped under the app bar; Link Accessibility; Bottom Navigation Fixed; Breadcrumbs Customization — этап 32; Router integration — гайд Router links
- [ ] Drawer — Responsive (две панели по `sx`); Pagination — Custom icons (нужен React-компонент в `renderItem`); Breadcrumbs — Chip-пример

### Этап 15 — Material — Navigation II (`ngx-mui-material/material`)

| Экспорт                | Страница     | Селектор                    | Children | Spec | Wrapper | Props | Контрол | В Forms | EN  | RU  | Demos        | Preview | Статус  |
| ---------------------- | ------------ | --------------------------- | -------- | ---- | ------- | ----- | ------- | ------- | --- | --- | ------------ | ------- | ------- |
| MuiMenu                | `menu`       | `mui-menu`                  | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 10/10        | ✅      | ✅ done |
| MuiMenuList            | `menu`       | `mui-menu-list`             | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (menu)       | (page)  | ✅ done |
| MuiMenubar             | `menubar`    | `mui-menubar`               | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 6/6          | ✅      | ✅ done |
| MuiMenubarMenu         | `menubar`    | `mui-menubar-menu`          | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (menubar)    | (page)  | ✅ done |
| MuiMenubarItem         | `menubar`    | `mui-menubar-item`          | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (menubar)    | (page)  | ✅ done |
| MuiMenubarCheckboxItem | `menubar`    | `mui-menubar-checkbox-item` | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (menubar)    | (page)  | ✅ done |
| MuiMenubarRadioGroup   | `menubar`    | `mui-menubar-radio-group`   | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (menubar)    | (page)  | ✅ done |
| MuiMenubarRadioItem    | `menubar`    | `mui-menubar-radio-item`    | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (menubar)    | (page)  | ✅ done |
| MuiMenubarSeparator    | `menubar`    | `mui-menubar-separator`     | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (menubar)    | (page)  | ✅ done |
| MuiMenubarGroup        | `menubar`    | `mui-menubar-group`         | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (menubar)    | (page)  | ✅ done |
| MuiMenubarSubmenu      | `menubar`    | `mui-menubar-submenu`       | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (menubar)    | (page)  | ✅ done |
| MuiTabs                | `tabs`       | `mui-tabs`                  | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 8/8          | ✅      | ✅ done |
| MuiTab                 | `tabs`       | `mui-tab`                   | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (tabs)       | (page)  | ✅ done |
| MuiTabScrollButton     | `tabs`       | `mui-tab-scroll-button`     | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (tabs)       | (page)  | ✅ done |
| MuiStepper             | `stepper`    | `mui-stepper`               | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 8/9          | ✅      | ✅ done |
| MuiStep                | `stepper`    | `mui-step`                  | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (stepper)    | (page)  | ✅ done |
| MuiStepLabel           | `stepper`    | `mui-step-label`            | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (stepper)    | (page)  | ✅ done |
| MuiStepButton          | `stepper`    | `mui-step-button`           | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (stepper)    | (page)  | ✅ done |
| MuiStepContent         | `stepper`    | `mui-step-content`          | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (stepper)    | (page)  | ✅ done |
| MuiStepConnector       | `stepper`    | `mui-step-connector`        | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (stepper)    | (page)  | ✅ done |
| MuiStepIcon            | `stepper`    | `mui-step-icon`             | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (stepper)    | (page)  | ✅ done |
| MuiMobileStepper       | `stepper`    | `mui-mobile-stepper`        | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (stepper)    | (page)  | ✅ done |
| MuiSpeedDial           | `speed-dial` | `mui-speed-dial`            | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 5/5          | ✅      | ✅ done |
| MuiSpeedDialAction     | `speed-dial` | `mui-speed-dial-action`     | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (speed-dial) | (page)  | ✅ done |
| MuiSpeedDialIcon       | `speed-dial` | `mui-speed-dial-icon`       | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (speed-dial) | (page)  | ✅ done |

- Menubar в MUI — не экспорт `@mui/material`, а рецепт на Base UI (`@base-ui/react`): обёртки живут в отдельной точке входа `ngx-mui-material/menubar` с необязательным peer `@base-ui/react` (ADR 0012); React-часть — свои компоненты со стилями темы MUI. Пункты `mui-menu-item` собирают `mui-menu` и `mui-menu-list` (общий коллектор со списком: пункты, разделители, подзаголовки) и `mui-select`. Степпер собирает шаги, шаг — свои части (`label`/`button`/`content`), соединитель и значок `speed-dial` — отдельные коллекторы (`mui-step-connector` → `connector`, `mui-speed-dial-icon` → `icon`).
- `mui-tab` без `mui-tabs` не рендерится (нужен контекст roving tab index): контракт-тест заменён тестом внутри `mui-tabs`; `ariaLabelTarget` и `skipDomAttributes` в `describeWrapperContract`.
- [x] Menu Account и Customization, Stepper Customized и Speed Dial Direction сделаны на этапе 32 (остались: Stepper Progress — совпадает с мобильным степпером; Speed Dial с подложкой)

### Этап 16 — Material — Layout (`ngx-mui-material/material`)

| Экспорт             | Страница     | Селектор                  | Children | Spec | Wrapper | Props | Контрол | В Forms | EN  | RU  | Demos | Preview | Статус  |
| ------------------- | ------------ | ------------------------- | -------- | ---- | ------- | ----- | ------- | ------- | --- | --- | ----- | ------- | ------- |
| MuiBox              | `box`        | `mui-box`                 | context  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 2/2   | ✅      | ✅ done |
| MuiContainer        | `container`  | `mui-container`           | context  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 3/3   | ✅      | ✅ done |
| MuiGrid             | `grid`       | `mui-grid`                | context  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 7/7   | ✅      | ✅ done |
| MuiStack            | `stack`      | `mui-stack`               | context  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 4/4   | ✅      | ✅ done |
| MuiImageList        | `image-list` | `mui-image-list`          | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 5/5   | ✅      | ✅ done |
| MuiImageListItem    | `image-list` | `mui-image-list-item`     | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 5/5   | ✅      | ✅ done |
| MuiImageListItemBar | `image-list` | `mui-image-list-item-bar` | context  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 5/5   | ✅      | ✅ done |

- Stack отдаёт содержимое как один проецируемый элемент, поэтому по умолчанию `useFlexGap = true` (margin-отступы MUI не достают до элементов), а проп `divider` исключён (`@muiExclude`): разделитель — `mui-divider` между элементами. `ImageList` собирает `mui-image-list-item` (`ul > li`); директива `muiImageListItemImg` добавляет `<img>` класс `MuiImageListItem-img` (MUI оформляет только прямой React-`img`). Демо не требуют сети: картинки — SVG data URI.
- [x] Grid — Nested, Offset, Columns и Container — Breakpoints сделаны на этапе 32 (ImageList — Custom, action icon остаются).

### Этап 17 — Material — Utils (`ngx-mui-material/material`)

| Экспорт              | Страница              | Селектор                  | Children | Spec | Wrapper | Props | Контрол | В Forms | EN  | RU  | Demos | Preview | Статус  |
| -------------------- | --------------------- | ------------------------- | -------- | ---- | ------- | ----- | ------- | ------- | --- | --- | ----- | ------- | ------- |
| MuiClickAwayListener | `click-away-listener` | `mui-click-away-listener` | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 2/3   | ✅      | ✅ done |
| MuiCssBaseline       | `css-baseline`        | `mui-css-baseline`        | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 2/3   | ✅      | ✅ done |
| MuiScopedCssBaseline | `css-baseline`        | `mui-scoped-css-baseline` | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 2/3   | ✅      | ✅ done |
| MuiGlobalStyles      | `css-baseline`        | `mui-global-styles`       | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 2/3   | ✅      | ✅ done |
| MuiModal             | `modal`               | `mui-modal`               | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 3/4   | ✅      | ✅ done |
| MuiNoSsr             | `no-ssr`              | `mui-no-ssr`              | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 2/2   | ✅      | ✅ done |
| MuiPopover           | `popover`             | `mui-popover`             | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 3/6   | ✅      | ✅ done |
| MuiPopper            | `popper`              | `mui-popper`              | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 4/4   | ✅      | ✅ done |
| MuiPortal            | `portal`              | `mui-portal`              | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 1/1   | ✅      | ✅ done |
| MuiCollapse          | `transitions`         | `mui-collapse`            | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 6/9   | ✅      | ✅ done |
| MuiFade              | `transitions`         | `mui-fade`                | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 6/9   | ✅      | ✅ done |
| MuiGrow              | `transitions`         | `mui-grow`                | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 6/9   | ✅      | ✅ done |
| MuiSlide             | `transitions`         | `mui-slide`               | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 6/9   | ✅      | ✅ done |
| MuiZoom              | `transitions`         | `mui-zoom`                | —        | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 6/9   | ✅      | ✅ done |
| muiMediaQuery()      | `use-media-query`     | ➖                        | —        | ✅   | ➖      | ➖    | ➖      | ➖      | ✅  | ✅  | 2/2   | ✅      | ✅ done |
| injectColorScheme()  | `dark-mode`           | ➖                        | —        | ✅   | ➖      | ➖    | ➖      | ➖      | ✅  | ✅  | 1/1   | ✅      | ✅ done |

Задачи этапа 17:

- [x] 14 обёрток: `ClickAwayListener`, `CssBaseline`, `ScopedCssBaseline`, `GlobalStyles`, `Modal`, `NoSsr`, `Popover`, `Popper`, `Portal`, `Collapse`, `Fade`, `Grow`, `Slide`, `Zoom`
- [x] Переходы `Fade`/`Grow`/`Slide`/`Zoom` стилизуют блочный `<span>` вокруг содержимого (`display: contents` без бокса анимацию не показывает); `Collapse` имеет свой элемент
- [x] `Modal`: обёртка содержимого — блок (`display: block !important` через `sx`), иначе фокус не попадает в окно; браузерный спек (фокус, Escape)
- [x] `Popper`: проп `transition` исключён (нужны дети-функция); внутри — `mui-fade`/`mui-grow` с `keepMounted`
- [x] `injectColorScheme()` (D7): мост `useColorScheme` в `withMuiTheme()` → сигналы `mode`, `systemMode`, `colorScheme`, метод `setMode`
- [x] `muiMediaQuery()` — страница `use-media-query`
- [x] Документация: категория Utils, 10 страниц EN/RU, 22 демо, превью; `anchorEl` берётся из `button.react.ref()`
- [x] Popover — Mouse over уже есть (`popover-hover-demo`); Modal — Keep mounted и Popper — Virtual element сделаны на этапе 32. Не делаем: Modal — Transitions (`Modal` клонирует ребёнка с `in`/`onExited`, Angular-обёртка `mui-fade` их не получает; для анимации окна есть `mui-dialog` и переходы внутри содержимого), ClickAwayListener — Portal, Popper — Scroll playground, Transitions — Container/Slide-from-container и collapse of children (нет аналога без обмена `ref` контейнера)

### Этап 19 — Lab (подтверждён пользователем 2026-12-03) (`ngx-mui-material/lab`)

| Экспорт                    | Страница   | Селектор                        | Children | Spec | Wrapper | Props | Контрол | В Forms | EN  | RU  | Demos      | Preview | Статус  |
| -------------------------- | ---------- | ------------------------------- | -------- | ---- | ------- | ----- | ------- | ------- | --- | --- | ---------- | ------- | ------- |
| MuiMasonry                 | `masonry`  | `mui-masonry`                   | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 6/6        | ✅      | ✅ done |
| MuiMasonryItem             | `masonry`  | `mui-masonry-item`              | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (masonry)  | (page)  | ✅ done |
| MuiTimeline                | `timeline` | `mui-timeline`                  | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 9/9        | ✅      | ✅ done |
| MuiTimelineItem            | `timeline` | `mui-timeline-item`             | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (timeline) | (page)  | ✅ done |
| MuiTimelineSeparator       | `timeline` | `mui-timeline-separator`        | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (timeline) | (page)  | ✅ done |
| MuiTimelineConnector       | `timeline` | `mui-timeline-connector`        | context  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (timeline) | (page)  | ✅ done |
| MuiTimelineContent         | `timeline` | `mui-timeline-content`          | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (timeline) | (page)  | ✅ done |
| MuiTimelineDot             | `timeline` | `mui-timeline-dot`              | context  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (timeline) | (page)  | ✅ done |
| MuiTimelineOppositeContent | `timeline` | `mui-timeline-opposite-content` | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (timeline) | (page)  | ✅ done |
| MuiTabContext              | `tabs`     | `mui-tab-context`               | context  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (tabs)     | (page)  | ✅ done |
| MuiTabList                 | `tabs`     | `mui-tab-list`                  | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (tabs)     | (page)  | ✅ done |
| MuiTabPanel                | `tabs`     | `mui-tab-panel`                 | context  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (tabs)     | (page)  | ✅ done |

### Этап 20 — Data Grid — ядро (`ngx-mui-material/x-data-grid`)

| Экспорт                                       | Страница            | Селектор                         | Children  | Spec      | Wrapper | Props | Контрол | В Forms | EN  | RU  | Demos     | Preview | Статус  |
| --------------------------------------------- | ------------------- | -------------------------------- | --------- | --------- | ------- | ----- | ------- | ------- | --- | --- | --------- | ------- | ------- |
| MuiDataGrid                                   | `data-grid`         | `mui-data-grid`                  | templates | ✅        | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 6/6       | ✅      | ✅ done |
| MuiGridCell (directive `muiGridCell`)         | `data-grid`         | ➖                               | ➖        | ✅        | ➖      | ➖    | ➖      | ➖      | ✅  | ✅  | (page)    | ➖      | ✅ done |
| MuiGridEditCell (directive `muiGridEditCell`) | `data-grid`         | ➖                               | ➖        | ✅        | ➖      | ➖    | ➖      | ➖      | ✅  | ✅  | (page)    | ➖      | ✅ done |
| MuiGridHeader (directive `muiGridHeader`)     | `data-grid`         | ➖                               | ➖        | ✅        | ➖      | ➖    | ➖      | ➖      | ✅  | ✅  | (page)    | ➖      | ✅ done |
| MuiGridSlot (directive `muiGridSlot`)         | `data-grid`         | ➖                               | ➖        | ✅        | ➖      | ➖    | ➖      | ➖      | ✅  | ✅  | (page)    | ➖      | ✅ done |
| injectGridApiRef()                            | `data-grid`         | ➖                               | ➖        | ✅        | ➖      | ➖    | ➖      | ➖      | ✅  | ✅  | (page)    | ➖      | ✅ done |
| MuiGridToolbar                                | `data-grid-toolbar` | `mui-grid-toolbar`               | context   | (toolbar) | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 2/2       | ✅      | ✅ done |
| MuiGridToolbarButton                          | `data-grid-toolbar` | `mui-grid-toolbar-button`        | context   | (toolbar) | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (toolbar) | ➖      | ✅ done |
| MuiGridColumnsPanelTrigger                    | `data-grid-toolbar` | `mui-grid-columns-panel-trigger` | context   | (toolbar) | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (toolbar) | ➖      | ✅ done |
| MuiGridFilterPanelTrigger                     | `data-grid-toolbar` | `mui-grid-filter-panel-trigger`  | context   | (toolbar) | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (toolbar) | ➖      | ✅ done |
| MuiGridExportCsv                              | `data-grid-toolbar` | `mui-grid-export-csv`            | context   | (toolbar) | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (toolbar) | ➖      | ✅ done |
| MuiGridExportPrint                            | `data-grid-toolbar` | `mui-grid-export-print`          | context   | (toolbar) | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (toolbar) | ➖      | ✅ done |
| MuiGridQuickFilter                            | `data-grid-toolbar` | `mui-grid-quick-filter`          | context   | (toolbar) | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (toolbar) | ➖      | ✅ done |
| MuiGridQuickFilterControl                     | `data-grid-toolbar` | `mui-grid-quick-filter-control`  | context   | (toolbar) | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (toolbar) | ➖      | ✅ done |
| MuiGridQuickFilterClear                       | `data-grid-toolbar` | `mui-grid-quick-filter-clear`    | context   | (toolbar) | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (toolbar) | ➖      | ✅ done |
| MuiGridQuickFilterTrigger                     | `data-grid-toolbar` | `mui-grid-quick-filter-trigger`  | context   | (toolbar) | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (toolbar) | ➖      | ✅ done |

Имена toolbar-компонентов начинаются с `Grid`: `mui-toolbar` уже занят Material UI (D24). Контрактного теста у них нет — им нужен контекст таблицы, поэтому они проверяются составным тестом `grid-toolbar.spec.ts` внутри `mui-data-grid`. Шаблоны ячеек, редакторов, заголовков и слотов собираются через `contentChildren` (ADR 0010); слот `muiGridSlot` — дополнение к плану.

### Этап 21 — Data Grid — страницы функций (`ngx-mui-material/x-data-grid`)

Сверка с навигацией MUI X 9.19 (2026-12-03): добавились разделы Components (Columns/Filter/Pivot/Computed columns/Charts/AI panel — у MUI помечены planned), Server-side data (New), Formulas, Undo and redo, Charts integration, AI Assistant (New). Страницы сгруппированы по разделам MUI (D25): одна страница на раздел, подразделы — заголовками, демо — на каждую Community-функцию.

| Страница (`x/data-grid/…`)   | Разделы MUI                             | EN  | RU  | Демо | Статус |
| ---------------------------- | --------------------------------------- | --- | --- | ---- | ------ |
| `data-grid-layout`           | Layout, Virtualization, Scrolling       | ✅  | ✅  | 1    | ✅     |
| `data-grid-columns`          | Columns (+ Pro-плашки)                  | ✅  | ✅  | 1    | ✅     |
| `data-grid-rows`             | Rows (+ Pro-плашки)                     | ✅  | ✅  | 1    | ✅     |
| `data-grid-cells`            | Cells                                   | ✅  | ✅  | 1    | ✅     |
| `data-grid-editing`          | Editing                                 | ✅  | ✅  | 1    | ✅     |
| `data-grid-sorting`          | Sorting                                 | ✅  | ✅  | 1    | ✅     |
| `data-grid-filtering`        | Filtering                               | ✅  | ✅  | 1    | ✅     |
| `data-grid-pagination`       | Pagination                              | ✅  | ✅  | 1    | ✅     |
| `data-grid-selection`        | Row selection                           | ✅  | ✅  | 1    | ✅     |
| `data-grid-export`           | Export, Copy and paste                  | ✅  | ✅  | 1    | ✅     |
| `data-grid-accessibility`    | Accessibility, Localization (`ruRU`)    | ✅  | ✅  | 1    | ✅     |
| `data-grid-server-side-data` | Server-side data (серверный режим)      | ✅  | ✅  | 1    | ✅     |
| `data-grid-components`       | Components                              | ✅  | ✅  | 1    | ✅     |
| `data-grid-customization`    | Styling, Overlays, Custom subcomponents | ✅  | ✅  | 1    | ✅     |
| `data-grid-resources`        | API object, Events, State, Performance  | ✅  | ✅  | 1    | ✅     |
| `data-grid-pro-premium`      | Плашки Pro/Premium                      | ✅  | ✅  | ➖   | ✅     |

### Этап 22 — Date and Time Pickers — даты (`ngx-mui-material/x-date-pickers`)

| Экспорт                 | Страница                  | Селектор                    | Children | Spec | Wrapper | Props | Контрол    | В Forms | EN  | RU  | Demos | Preview | Статус  |
| ----------------------- | ------------------------- | --------------------------- | -------- | ---- | ------- | ----- | ---------- | ------- | --- | --- | ----- | ------- | ------- |
| withDatePickers()       | `date-pickers-quickstart` | ➖                          | ➖       | ✅   | ✅      | ✅    | ➖         | ➖      | ✅  | ✅  | 2/2   | ✅      | ✅ done |
| MuiLocalizationProvider | `date-pickers-quickstart` | `mui-localization-provider` | context  | ✅   | ✅      | ✅    | ➖         | ➖      | ✅  | ✅  | 2/2   | ✅      | ✅ done |
| MuiDatePicker           | `date-components`         | `mui-date-picker`           | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ✅      | ✅  | ✅  | 7/7   | ✅      | ✅ done |
| MuiDesktopDatePicker    | `date-components`         | `mui-desktop-date-picker`   | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | 7/7   | ✅      | ✅ done |
| MuiMobileDatePicker     | `date-components`         | `mui-mobile-date-picker`    | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | 7/7   | ✅      | ✅ done |
| MuiStaticDatePicker     | `date-components`         | `mui-static-date-picker`    | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | 7/7   | ✅      | ✅ done |
| MuiDateCalendar         | `date-components`         | `mui-date-calendar`         | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | 7/7   | ✅      | ✅ done |
| MuiMonthCalendar        | `date-components`         | `mui-month-calendar`        | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | 7/7   | ✅      | ✅ done |
| MuiYearCalendar         | `date-components`         | `mui-year-calendar`         | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | 7/7   | ✅      | ✅ done |
| MuiPickerDay            | `date-components`         | `mui-picker-day`            | ➖       | ✅   | ✅      | ✅    | ➖         | ➖      | ✅  | ✅  | 7/7   | ✅      | ✅ done |
| MuiDateField            | `date-fields`             | `mui-date-field`            | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ✅      | ✅  | ✅  | 3/3   | ✅      | ✅ done |

### Этап 23 — Date and Time Pickers — время и дата-время (`ngx-mui-material/x-date-pickers`)

| Экспорт                     | Страница               | Селектор                          | Children | Spec | Wrapper | Props | Контрол    | В Forms | EN  | RU  | Demos | Preview | Статус  |
| --------------------------- | ---------------------- | --------------------------------- | -------- | ---- | ------- | ----- | ---------- | ------- | --- | --- | ----- | ------- | ------- |
| MuiTimePicker               | `time-components`      | `mui-time-picker`                 | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ✅      | ✅  | ✅  | 6/6   | ✅      | ✅ done |
| MuiDesktopTimePicker        | `time-components`      | `mui-desktop-time-picker`         | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | 6/6   | ✅      | ✅ done |
| MuiMobileTimePicker         | `time-components`      | `mui-mobile-time-picker`          | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | 6/6   | ✅      | ✅ done |
| MuiStaticTimePicker         | `time-components`      | `mui-static-time-picker`          | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | 6/6   | ✅      | ✅ done |
| MuiTimeClock                | `time-components`      | `mui-time-clock`                  | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | 6/6   | ✅      | ✅ done |
| MuiDigitalClock             | `time-components`      | `mui-digital-clock`               | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | 6/6   | ✅      | ✅ done |
| MuiMultiSectionDigitalClock | `time-components`      | `mui-multi-section-digital-clock` | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | 6/6   | ✅      | ✅ done |
| MuiDateTimePicker           | `date-time-components` | `mui-date-time-picker`            | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ✅      | ✅  | ✅  | 4/4   | ✅      | ✅ done |
| MuiDesktopDateTimePicker    | `date-time-components` | `mui-desktop-date-time-picker`    | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | 4/4   | ✅      | ✅ done |
| MuiMobileDateTimePicker     | `date-time-components` | `mui-mobile-date-time-picker`     | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | 4/4   | ✅      | ✅ done |
| MuiStaticDateTimePicker     | `date-time-components` | `mui-static-date-time-picker`     | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | 4/4   | ✅      | ✅ done |
| MuiTimeField                | `date-fields`          | `mui-time-field`                  | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | 4/4   | ✅      | ✅ done |
| MuiDateTimeField            | `date-fields`          | `mui-date-time-field`             | ➖       | ✅   | ✅      | ✅    | `value` ✅ | ➖      | ✅  | ✅  | 4/4   | ✅      | ✅ done |

### Этап 25 — Charts — типы графиков (`ngx-mui-material/x-charts`)

Сверка с `@mui/x-charts` 9.19.0 (2026-12-03): `RadialBarChart` и `RadialLineChart` входят только в Premium (`@mui/x-charts-premium`); в Community есть радиальные оси и `ChartsRadialDataProvider` для композиции, поэтому страница `radial` и `ChartsDataProvider` переходят на этап 26 (D28). Части `Gauge` рисуются внутри `<svg>`, поэтому `MuiGaugeContainer` собирает их (ADR 0004, 0009).

| Экспорт              | Страница    | Селектор                  | Children  | Spec              | Wrapper | Props | Контрол | В Forms | EN  | RU  | Demos   | Preview | Статус                                    |
| -------------------- | ----------- | ------------------------- | --------- | ----------------- | ------- | ----- | ------- | ------- | --- | --- | ------- | ------- | ----------------------------------------- |
| MuiBarChart          | `bars`      | `mui-bar-chart`           | —         | ✅                | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 9/10    | ✅      | ✅ done                                   |
| MuiLineChart         | `lines`     | `mui-line-chart`          | —         | ✅                | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 5/6     | ✅      | ✅ done                                   |
| MuiPieChart          | `pie`       | `mui-pie-chart`           | —         | ✅                | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 9/10    | ✅      | ✅ done                                   |
| MuiScatterChart      | `scatter`   | `mui-scatter-chart`       | —         | ✅                | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 6/8     | ✅      | ✅ done                                   |
| MuiSparkLineChart    | `sparkline` | `mui-spark-line-chart`    | —         | ✅                | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 6/6     | ✅      | ✅ done                                   |
| MuiGauge             | `gauge`     | `mui-gauge`               | —         | ✅                | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 6/7     | ✅      | ✅ done                                   |
| MuiGaugeContainer    | `gauge`     | `mui-gauge-container`     | collect   | ✅                | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 6/7     | ✅      | ✅ done                                   |
| MuiGaugeReferenceArc | `gauge`     | `mui-gauge-reference-arc` | collected | (gauge-container) | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (gauge) | ➖      | ✅ done                                   |
| MuiGaugeValueArc     | `gauge`     | `mui-gauge-value-arc`     | collected | (gauge-container) | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (gauge) | ➖      | ✅ done                                   |
| MuiGaugeValueText    | `gauge`     | `mui-gauge-value-text`    | collected | (gauge-container) | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (gauge) | ➖      | ✅ done                                   |
| MuiRadarChart        | `radar`     | `mui-radar-chart`         | —         | ✅                | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 8/10    | ✅      | ✅ done                                   |
| MuiRadialBarChart    | —           | —                         | ➖        | ➖                | ➖      | ➖    | ➖      | ➖      | ➖  | ➖  | ➖      | ➖      | ⛔ Premium (`@mui/x-charts-premium`, D28) |
| MuiRadialLineChart   | —           | —                         | ➖        | ➖                | ➖      | ➖    | ➖      | ➖      | ➖  | ➖  | ➖      | ➖      | ⛔ Premium (`@mui/x-charts-premium`, D28) |

| Страница (`x/charts/…`) | Разделы MUI                                                | EN  | RU  | Демо | Статус |
| ----------------------- | ---------------------------------------------------------- | --- | --- | ---- | ------ |
| `charts-overview`       | Overview, Quickstart, Examples                             | ✅  | ✅  | 1    | ✅     |
| `charts-pro-premium`    | Плашки Pro/Premium: Heatmap, Funnel, Sankey, Candlestick … | ✅  | ✅  | ➖   | ✅     |

Разделы Composition страниц графиков (и Plot customization, Axis values) — на этапе 26: элемент графика пока не принимает SVG-детей (`@muiExclude children`). Клики и наведение графиков MUI X 9 считаются по координатам указателя, поэтому проверяются в `*.browser.spec.ts`. В `@mui/x-charts` 9.19 SVG с ролью `meter` у `Gauge` помечен `aria-hidden` (проблема MUI, описана на странице Gauge).

### Этап 26 — Charts — композиция (состав по ADR 0009) (`ngx-mui-material/x-charts`)

В `@mui/x-charts` 9 контейнер называется `ChartsContainer` (не `ChartContainer`), поэтому обёртка — `MuiChartsContainer`. SVG-части (графики, оси, сетка, опорные линии, подсветка оси, clip path, подсказка) собирают `MuiChartsContainer` и `MuiChartsSurface` общим сборщиком `CHARTS_SURFACE_COLLECTOR` (`x-charts/src/internal/charts-surface-children.ts`); вне поверхности часть бросает понятную ошибку (`ɵrequireChartsSurface`). Легенда и обёртка `ChartsWrapper` — HTML: они монтируются сами внутри провайдера данных (D30). Состояние подсказки и подсветки — `input()` + `xChange`, как у графиков (D29).

| Экспорт                     | Страница             | Селектор                          | Children  | Spec                   | Wrapper | Props | Контрол | В Forms | EN  | RU  | Demos         | Preview | Статус  |
| --------------------------- | -------------------- | --------------------------------- | --------- | ---------------------- | ------- | ----- | ------- | ------- | --- | --- | ------------- | ------- | ------- |
| MuiChartsDataProvider       | `charts-composition` | `mui-charts-data-provider`        | context   | ✅                     | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 6/6           | ➖      | ✅ done |
| MuiChartsRadialDataProvider | `radial`             | `mui-charts-radial-data-provider` | context   | ✅                     | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 1/1           | ✅      | ✅ done |
| MuiChartsWrapper            | `charts-composition` | `mui-charts-wrapper`              | context   | (data-provider)        | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (composition) | ➖      | ✅ done |
| MuiChartsContainer          | `charts-composition` | `mui-charts-container`            | collect   | ✅                     | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (composition) | ✅      | ✅ done |
| MuiChartsSurface            | `charts-composition` | `mui-charts-surface`              | collect   | ✅                     | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (composition) | ➖      | ✅ done |
| MuiBarPlot                  | `charts-composition` | `mui-bar-plot`                    | collected | (charts-container)     | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (composition) | ➖      | ✅ done |
| MuiLinePlot                 | `charts-composition` | `mui-line-plot`                   | collected | (charts-container)     | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (composition) | ➖      | ✅ done |
| MuiAreaPlot                 | `charts-composition` | `mui-area-plot`                   | collected | (charts-container)     | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (composition) | ➖      | ✅ done |
| MuiMarkPlot                 | `charts-composition` | `mui-mark-plot`                   | collected | (charts-container)     | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (composition) | ➖      | ✅ done |
| MuiScatterPlot              | `charts-composition` | `mui-scatter-plot`                | collected | (charts-container)     | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (composition) | ➖      | ✅ done |
| MuiPiePlot                  | `charts-composition` | `mui-pie-plot`                    | collected | (charts-container)     | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (composition) | ➖      | ✅ done |
| MuiChartsXAxis              | `charts-composition` | `mui-charts-x-axis`               | collected | (charts-container)     | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (composition) | ➖      | ✅ done |
| MuiChartsYAxis              | `charts-composition` | `mui-charts-y-axis`               | collected | (charts-container)     | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (composition) | ➖      | ✅ done |
| MuiChartsGrid               | `charts-composition` | `mui-charts-grid`                 | collected | (charts-container)     | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (composition) | ➖      | ✅ done |
| MuiChartsLegend             | `charts-composition` | `mui-charts-legend`               | —         | (data-provider)        | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (composition) | ➖      | ✅ done |
| MuiChartsTooltip            | `charts-composition` | `mui-charts-tooltip`              | collected | (charts-container)     | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (composition) | ➖      | ✅ done |
| MuiChartsReferenceLine      | `charts-composition` | `mui-charts-reference-line`       | collected | (charts-container)     | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (composition) | ➖      | ✅ done |
| MuiChartsAxisHighlight      | `charts-composition` | `mui-charts-axis-highlight`       | collected | (charts-container)     | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (composition) | ➖      | ✅ done |
| MuiChartsClipPath           | `charts-composition` | `mui-charts-clip-path`            | collected | (charts-container)     | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (composition) | ➖      | ✅ done |
| MuiChartsRotationAxis       | `radial`             | `mui-charts-rotation-axis`        | collected | (radial-data-provider) | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (radial)      | ➖      | ✅ done |
| MuiChartsRadiusAxis         | `radial`             | `mui-charts-radius-axis`          | collected | (radial-data-provider) | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (radial)      | ➖      | ✅ done |
| MuiChartsRadialGrid         | `radial`             | `mui-charts-radial-grid`          | collected | (radial-data-provider) | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (radial)      | ➖      | ✅ done |

Разделы страницы Composition MUI: контейнер, провайдер + обёртка + поверхность, линии/области/маркеры, точки, круг, опорные линии и подсветка — по демо; clip path и стилизация — в тексте. `MuiChartsRadialAxisHighlight` и `RadarAxis` не обёрнуты (радиальные графики — Premium, D28). Взаимодействие (наведение, клики) проверяется в `*.browser.spec.ts` графиков этапа 25.

### Этап 27 — Tree View (`ngx-mui-material/x-tree-view`)

| Экспорт                | Страница           | Селектор               | Children | Spec | Wrapper | Props | Контрол | В Forms | EN  | RU  | Demos  | Preview | Статус  |
| ---------------------- | ------------------ | ---------------------- | -------- | ---- | ------- | ----- | ------- | ------- | --- | --- | ------ | ------- | ------- |
| MuiSimpleTreeView      | `simple-tree-view` | `mui-simple-tree-view` | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 5/5    | ✅      | ✅ done |
| MuiTreeItem            | `simple-tree-view` | `mui-tree-item`        | collect  | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | (page) | ➖      | ✅ done |
| MuiRichTreeView        | `rich-tree-view`   | `mui-rich-tree-view`   | data     | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 7/7    | ✅      | ✅ done |
| injectTreeViewApiRef() | `rich-tree-view`   | ➖                     | ➖       | ✅   | ➖      | ➖    | ➖      | ➖      | ✅  | ✅  | (page) | ➖      | ✅ done |

Страницы: `tree-view-overview` (быстрый старт, выбор компонента, состояние), `simple-tree-view`, `rich-tree-view`, `tree-view-pro` (плашки Pro). Деревья обоих видов задают состояние как `input()` + `xChange` (D29). `MuiTreeItem` собирает вложенные элементы тем же сборщиком, что и `MuiSimpleTreeView`; вне дерева бросает ошибку (D31).

### Этап 28 — Scheduler (experimental) (`ngx-mui-material/x-scheduler`)

| Экспорт                     | Страница         | Селектор             | Children | Spec | Wrapper | Props | Контрол | В Forms | EN  | RU  | Demos  | Preview | Статус  |
| --------------------------- | ---------------- | -------------------- | -------- | ---- | ------- | ----- | ------- | ------- | --- | --- | ------ | ------- | ------- |
| MuiEventCalendar            | `event-calendar` | `mui-event-calendar` | ➖       | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 7/7    | ✅      | ✅ done |
| injectEventCalendarApiRef() | `event-calendar` | ➖                   | ➖       | ✅   | ➖      | ➖    | ➖      | ➖      | ✅  | ✅  | (page) | ➖      | ✅ done |

Пакет `@mui/x-scheduler` в бете (`9.0.0-beta.17`, dist-tag `latest`), поэтому peer — `^9.0.0-beta.17`, а в корне зафиксирована точная версия. Остальной экспорт пакета (отдельные `*View`/`Standalone*View`, `StandaloneEvent`, части диалога события) — строительные блоки для своей сборки календаря; они отложены вместе с Premium (см. D32). Для jsdom-тестов нужен `projects/ngx-mui-material/vitest.config.mts` (`server.deps.inline` для `@mui/x-scheduler` и `@atlaskit/*`: иначе Node отвергает импорт каталога `@atlaskit/pragmatic-drag-and-drop/adapter/element-adapter`).

### Этап 29 — Chat (experimental) (`ngx-mui-material/x-chat`)

| Экспорт                 | Страница   | Селектор       | Children | Spec | Wrapper | Props | Контрол | В Forms | EN  | RU  | Demos  | Preview | Статус  |
| ----------------------- | ---------- | -------------- | -------- | ---- | ------- | ----- | ------- | ------- | --- | --- | ------ | ------- | ------- |
| MuiChatBox              | `chat-box` | `mui-chat-box` | ➖       | ✅   | ✅      | ✅    | ➖      | ➖      | ✅  | ✅  | 7/7    | ✅      | ✅ done |
| ChatBox building blocks | `chat-box` | ➖             | ➖       | ➖   | ➖      | ➖    | ➖      | ➖      | ✅  | ✅  | (page) | ➖      | ⏸ D33   |

`@mui/x-chat` в альфе (`9.0.0-alpha.23`, dist-tag `latest`; peer `^9.0.0-alpha.23`) и тянет `@mui/x-chat-headless`. Обёртка — `MuiChatBox` (параметр `adapter` обязателен; состояние `messages`, `conversations`, `activeConversationId`, `composerValue` — `input()` + `xChange` по D29; события `finish`, `errored`, `toolCall`, `data`). Остальной экспорт (`ChatMessageList`, `ChatComposer`, части сообщения и беседы, хуки и селекторы headless) — строительные блоки для своей сборки чата и отложен (D33). Для демо без сервера адаптер собран в `projects/docs/src/app/pages/x/chat/sample.ts`.

## Страницы документации

### Гайды

- [x] Getting started: Installation · Usage · Supported platforms
- [x] Customization: Theming · Dark mode · `sx` and `className` · Styled engine and CSP · Icons
- [x] Integration: Events and two-way binding · Content and slots · Passing any prop · Router links · Server rendering · Testing
- [x] FAQ · Roadmap · Changelog
- [x] Лендинг `/` · Галерея `/components`
- [ ] Material Icons (поиск) — этап 10

### Integration → Forms (этапы 7 → 24)

- [x] Гайд v1 (разделы 1–7, этап 7)
- [x] 1 Значение без форм · 2 Signal Forms · 3 Reactive Forms · 4 Template-driven
- [x] 5 Сообщения об ошибках · 6 Когда показывать ошибки · 7 disabled/readonly
- [x] 8 Асинхронная валидация · 9 Кросс-полевая · 10 Динамические поля
- [x] 11 Серверные ошибки · 12 Состояния отправки · 13 Фокус на невалидное · 14 Свой контрол (Transfer List)
- [x] Главное демо «Event registration»: Signal Forms · Reactive Forms · template-driven
- [x] Результаты: success · server validation error · network error · пустой submit

### Data Grid (этапы 20–21)

- [x] Overview · Quickstart · Features · Demos
- [x] Layout
- [x] Columns: Definition · Dimensions · Visibility · Custom columns · Header · Menu · Autogeneration · Spanning · Groups · Recipes · Ordering (Pro-плашка) · Pinning (Pro-плашка)
- [x] Rows: Definition · Updates · Height · Spanning · Master detail (Pro) · Ordering (Pro) · Pinning (Pro) · Lazy loading (Pro)
- [x] Cells
- [x] Editing: Overview · Persistence · Custom edit component · Recipes
- [x] Sorting
- [x] Filtering: Overview · Quick filter · Customization · Server-side · Header filters (Pro) · Multi-filters (Pro)
- [x] Pagination
- [x] Selection: Row selection · Cell selection (Premium)
- [x] Export (CSV, Print; Excel — Premium) · Copy and paste · Virtualization · Accessibility · Localization · Scrolling · List view (Pro) · Server-side data
- [x] Components: Usage · Toolbar · Export · Quick Filter · Prompt Field · Formula Bar
- [x] Customization: Styling basics · Styling recipes · Overlays · Custom subcomponents
- [x] Resources: API object · Events · State · Performance
- [x] Плашки Pro/Premium: Tree data · Row grouping · Aggregation · Pivoting · Formulas · Undo-redo · Charts integration · AI Assistant
- [x] Сверка с текущей навигацией MUI X в начале этапа 21

### Date and Time Pickers (этапы 22–23)

- [x] Overview · Quickstart (этап 22) · Base concepts
- [x] Date components · Time components · Date Time components · Field components
- [ ] Плашки Pro: Date Range · Time Range · Date Time Range
- [x] Validation (этап 23: ошибка пикера — ошибка формы, гайд)
- [x] Components lifecycle · Shortcuts · Accessibility — этап 32
- [x] Localization: Translated components · Date format and localization (этап 23, гайд)
- [x] Localization: UTC and timezones · Calendar systems — этап 32
- [x] Customization: Custom subcomponents (этап 23, гайд: `slots`, `slotProps`, `sx`)
- [x] Customization: Custom layout · Custom field · Custom opening button · Customization playground — текстом, без демо React-слотов — этап 32

### Charts (этапы 25–26)

- [x] Overview · Quickstart · Examples (этап 25: страница `charts-overview`; Examples — демо страниц графиков, D28)
- [x] Bars · Lines · Pie · Scatter · Sparkline · Gauge · Radar (этап 25)
- [x] Radial axes (этап 26, `radial`; радиальные графики — Premium, D28)
- [x] Плашки Pro/Premium: Heatmap · Funnel · Sankey · Candlestick · Export · Zoom and pan (этап 25, `charts-pro-premium`)
- [x] Composition (этап 26, `charts-composition`)
- [x] Accessibility · Animation · Axes · Brush · Custom components · Dataset · Highlighting · Label · Legend · Localization · Performance · Stacking · Styling · References · Toolbar · Tooltip · CSP · Data Grid integration — страница «Руководства по графикам» (этап 32)

### Tree View (этап 27)

- [x] Overview · Quickstart (`tree-view-overview`)
- [x] Simple Tree View: Items · Selection · Expansion · Customization · Focus
- [x] Rich Tree View: Items · Selection · Expansion · Customization · Focus · Label editing (+ API object)
- [x] Плашки Pro: Virtualization · Lazy loading · Ordering (`tree-view-pro`)
- [x] Accessibility · Item customization — этап 32

### Scheduler (этап 28)

- [x] Overview · Quickstart · Timezones · Accessibility — этап 32
- [x] Event Calendar: Events · Resources · Views · Read-only · Localization · API ref (одна страница `event-calendar`)
- [x] Event Calendar: Navigation · Drag interactions · Editing · Responsiveness · Preferences — отдельных демо нет — текстом — этап 32
- [x] Event dialog — текстом — этап 32
- [ ] Плашки Premium: Recurring events · Lazy loading · Event Timeline

### Chat (этап 29)

- [x] Инвентаризация компонентов (all-components + экспорты пакета) — раздел «Состав пакета»
- [x] Overview · Quickstart · Components · Accessibility — этап 32
- [x] ChatBox · Backend Connection · Error Handling — этап 32
- [x] Customization: Overview · Look & Feel · Structure — этап 32
- [x] Advanced: Building Blocks · Display · Behavior · Multi-conversation · AI and agents — текстом; блоки не обёрнуты
- [ ] Reference: Hooks · Selectors · Events & Callbacks · Performance

## Открытые вопросы и решения

| #   | Дата       | Вопрос                                                                                                                                                                 | Решение                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q1  | 2026-11-28 | Платформа документации                                                                                                                                                 | NG-DOC (ответ пользователя)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Q2  | 2026-11-28 | Структура пакетов                                                                                                                                                      | Один пакет + entry points (ответ пользователя)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Q3  | 2026-11-28 | MUI X Pro/Premium                                                                                                                                                      | Сначала Community, Pro/Premium после 1.0 (ответ пользователя)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Q4  | 2026-11-28 | Языки docs                                                                                                                                                             | EN + RU (ответ пользователя)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Q5  | 2026-11-28 | Установка                                                                                                                                                              | `ng add` + ручная (запрос пользователя)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Q6  | 2026-11-28 | Формы                                                                                                                                                                  | Host-директивы в самих контролах, страница Forms с полной формой (запрос пользователя); ADR 0005                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Q7  | открыт     | Нужен ли entry point `lab` (`@mui/lab`, prerelease)                                                                                                                    | спросить до этапа 19                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Q8  | 2026-11-28 | Создать GitHub-репозиторий `mokeev1995/ngx-mui-material`                                                                                                               | Создан публичным, `main` запушен (ответ пользователя)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Q10 | 2026-11-29 | Собранным детям (ADR 0004) нужен маппинг props без монтирования: добавить `injectReactProps()` в `ngx-react-interop` 1.1 или держать свой маппинг в core               | Сделано в interop: issue mokeev1995/ngx-react-interop#1, PR #2, релиз 1.1.0 (фикс 1.1.1). Используем `injectReactProps` из `ngx-react-interop@^1.1.1`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Q9  | открыт     | Бэклог: CDK harnesses, сервисы Dialog/Snackbar, `ng update`, visual regression, release-please, size-limit                                                             | решает пользователь                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| D1  | 2026-11-28 | Шаг 0.5: ставить runtime-зависимости сразу?                                                                                                                            | Нет (YAGNI, knip): `react`, `@mui/material`, `ngx-react-interop` и т. д. ставятся в корень при первом использовании (этап 1–2). Peers библиотеки объявлены сразу                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| D2  | 2026-11-28 | Один ESLint-конфиг или по проектам                                                                                                                                     | Один корневой `eslint.config.mjs` (как в interop); per-project конфиг и lint-таргет от `ng add angular-eslint` удалены, `cli.schematicCollections` = `@schematics/angular`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| D3  | 2026-11-28 | Сбор детей (ADR 0004)                                                                                                                                                  | Применяется и к структурным родителям: List, Table, Menu, ImageList, композиция Charts (S7, S9). Содержимое ребёнка — `<ng-template #content><ng-content /></ng-template>`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| D4  | 2026-11-28 | Контракт Signal Forms в Angular 22                                                                                                                                     | `touched` — input, касание — output `touch` (не `model`); accessor ставится только при `instanceof NgControl` (ADR 0005)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| D5  | 2026-11-28 | Языки docs                                                                                                                                                             | Две сборки через `DOCS_LOCALE` + Vite `define`; `index.md`/`index.ru.md` (ADR 0008)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| D6  | 2026-11-28 | CI и dependabot                                                                                                                                                        | commitlint пропускает сообщения dependabot «Bump …»; мажорные версии TypeScript игнорируются (их диктует Angular)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| D7  | 2026-11-29 | `injectColorScheme` на этапе 2?                                                                                                                                        | Нет (YAGNI): нужен только с темой на CSS-переменных; переносится на этап 17 (Utils, страница Dark mode). Тёмная тема docs делается через `withMuiTheme(() => …)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| D8  | 2026-11-29 | Стили Emotion в jsdom                                                                                                                                                  | В jsdom (Node) глобальные стили MUI грузят второй, CommonJS-экземпляр `@emotion/react`, который не видит кэш из контекста. Проверки стилей — только в `*.browser.spec.ts`; для SSR проверить на этапе 4 (4.11)                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| D9  | 2026-11-29 | Куда идут `aria-*` у составных контролов                                                                                                                               | MUI TextField ставит `aria-label` на корневой `div`. `MUI_MANUAL_DOM_ATTRIBUTES`: контрол сам кладёт атрибуты (например, в `slotProps.htmlInput`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| D10 | 2026-11-29 | Публикация в npm                                                                                                                                                       | Trusted Publishing (OIDC) в `release.yml`, без `NPM_TOKEN`. Первую версию пользователь публикует вручную (npm требует существующий пакет)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| D11 | 2026-11-29 | `injectFirst` и глобальные стили                                                                                                                                       | Emotion `prepend` не действует на `Global`: используем `insertionPoint` (`<meta name="mui-insertion-point">` в начале `<head>`) и первый тег кэша                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| D12 | 2026-11-29 | Как вызывать dev-схематики                                                                                                                                             | `npx ng g ./tools/schematics:<name>`: в `tools/schematics` лежит `package.json` с полем `schematics`; регистрация в `angular.json` не нужна                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| D13 | 2026-11-29 | Схематик `docs-page` и `check:catalog` на этапе 3                                                                                                                      | Перенесены на этап 4: им нужны приложение docs и каталог                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| D14 | 2026-11-29 | Скрипт тестов инструментов                                                                                                                                             | `test:tools` (схематики и проверки в `tools/`) вместо `test:schematics`; тесты `ng add` (этап 6) — отдельно                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| D16 | 2026-11-29 | Группы кнопок пересчитывают детей (`ButtonGroup`, `ToggleButtonGroup`)                                                                                                 | Не собирать детей (у собранного ребёнка хост не в DOM, и `(click)` на `mui-button` не срабатывает). Кнопки монтируются сами и получают MUI-контекст группы; кнопки регистрируют свой хост в группе (и из других компонентов), позицию (`firstButton`/`middleButton`/`lastButton`) группа считает в порядке DOM, кнопка добавляет класс в `className` (ADR 0004, дополнение)                                                                                                                                                                                                                                                                                     |
| D17 | 2026-11-29 | Собственный колбэк MUI с именем DOM-события и лишними аргументами (`ToggleButton.onClick(event, value)`)                                                               | Исключается как нативное событие (правило 8): `(click)` на хосте работает; `naming.cjs` больше не падает на таких props                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| D18 | 2026-11-29 | `ToggleButton`: R2 сделал бы `value` моделью                                                                                                                           | `value` — идентификатор кнопки (`input.required`), `onChange` → `(changed)`; внутри группы `onChange` не передаётся, чтобы MUI взял обработчик группы из контекста                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| D19 | 2026-11-29 | Отказ от изменения `model()` (enforce value set)                                                                                                                       | `model()` принимает значение сразу; отказ — вернуть значение через ссылку из шаблона (`group.value.set(…)`). Описано в гайде Events, покрыто тестом                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Q11 | открыт     | Булевы inputs как атрибуты (`<mui-button disabled>` вместо `[disabled]="true"`): `booleanAttribute`, сохраняющий `undefined` (иначе `false` перебивает контекст групп) | спросить пользователя                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| D20 | 2026-11-29 | Версии и сборка `ng add`                                                                                                                                               | `versions.ts` не генерируется: peer-диапазоны читаются из `package.json` пакета при запуске (`../../package.json`, одинаково в репозитории и в dist), остальное — константы в `versions.ts`. Сборка и копирование assets — один скрипт `tools/build-schematics.mjs` (вместо `copy-schematic-assets.mjs`); тесты схематика компилируют его в `.tmp/` (движок грузит только JS) и входят в `test:tools`. Опция `packages` принимает пустой список (`maxItems: 0`); `dateAdapter` появится с `x-date-pickers`                                                                                                                                                      |
| D21 | 2026-11-29 | Декоративные элементы и `pending` у текстовых полей                                                                                                                    | `TextField` и семейство `InputBase` рендерятся через внутренние React-обёртки (`TextFieldWithAdornments`, `*WithPending`): `endAdornment` из `<ng-template reactSlot>` приходит обычным prop-ом, поэтому индикатор `pending` добавляется после него, а не затирает его. Для `TextField` `startAdornment`/`endAdornment` — свои inputs (MUI держит их в `slotProps.input`)                                                                                                                                                                                                                                                                                       |
| D22 | 2026-11-29 | Переключатели, группа радио, слайдер и рейтинг как контролы                                                                                                            | `Checkbox`/`Switch` не `implements FormCheckboxControl`: у них есть MUI-prop `value`, а контракт запрещает его (во время выполнения `[formField]` берёт `checked`). У `Slider` `min`/`max` не совпадают с типами `FormValueControl`. `Radio.checked` — `input` + `checkedChange`, не `model`: внутри группы решает её значение, иначе нажатый радио остаётся отмеченным после `setValue`. У MUI `RadioGroup` нет `disabled`: `RadioGroupWithDisabled` передаёт его радио через React-контекст. `id` — prop, остальные атрибуты хоста — в `slotProps.input`                                                                                                      |
| D23 | 2026-11-29 | Пункты `Select`: содержимое и текст                                                                                                                                    | Пункт рисуется `Select`-ом дважды (в меню и как показанное значение), а проецируемое содержимое (`ng-content`) живёт в последнем созданном представлении шаблона. Меню получает живой шаблон, поле — текст пункта: он читается один раз из временного представления после первого рендера (`MenuItemContent` в `internal/select-items.ts`; контекст `InSelect`/`InMenu` через слот `list` меню). `ɵrenderCollected` не передаёт `children` аргументом, когда у ребёнка нет шаблона                                                                                                                                                                              |
| D24 | 2026-12-03 | Имена toolbar-компонентов Data Grid                                                                                                                                    | `MuiGridToolbar`, `MuiGridToolbarButton`, `MuiGridColumnsPanelTrigger`, … (`mui-grid-*`), а не `MuiToolbar`: `mui-toolbar` уже есть в `material`, и приложение с обоими entry points получило бы два компонента с одним селектором. Слоты таблицы (`toolbar`, оверлеи, `footer`) задаются шаблоном `muiGridSlot`; `id`/`title`/`aria-describedby` идут в `slotProps.root` (корень таблицы их игнорирует), `aria-label` — обычным prop-ом                                                                                                                                                                                                                        |
| D25 | 2026-12-03 | Страницы функций Data Grid                                                                                                                                             | Одна страница на раздел навигации MUI X (16 страниц), а не на каждый подраздел (около 40 отдельных страниц): подразделы — заголовки внутри страницы, демо — на каждую Community-функцию, Pro/Premium — одна общая страница с плашками. Страницы — гайды (не в каталоге), их проверяет e2e «page … renders»                                                                                                                                                                                                                                                                                                                                                      |
| D26 | 2026-12-03 | Ошибка пикера — ошибка формы                                                                                                                                           | `onError` MUI (`minDate`, `invalidDate` …) попадает в форму через `injectMuiParseErrors()`: для Reactive Forms и `ngModel` `MuiFormControlBinding` добавляет валидатор по сигналу, для Signal Forms — приватный хук `ɵFORM_CONTROL_INTEGRATION` Angular (тот же, что у `transformedValue`). Публичного API для «ошибки разбора» у контрола с CVA нет; хук проверен тестами, при смене Angular его надо проверить заново                                                                                                                                                                                                                                         |
| D27 | 2026-12-03 | Главная форма Forms                                                                                                                                                    | Три реализации одной формы делят `RegistrationBase`, поля и тексты; в Signal Forms `showWhen: 'submitted'` равен `touched` (форма не знает, что её отправили), поэтому в e2e переключатель проверяется через `dirty`. Известные пробелы: `MuiSlider` в Signal Forms типизирован как `number` (в демо `$any` для диапазона); Select `multiple` без чипов                                                                                                                                                                                                                                                                                                         |
| D28 | 2026-12-03 | Радиальные графики и `ChartsDataProvider` на этапе 25                                                                                                                  | `RadialBarChart`/`RadialLineChart` есть только в Premium (`@mui/x-charts-premium`), их обёртки — вместе с Premium после 1.0. Community даёт радиальные оси для композиции (`ChartsRadialDataProvider`, `ChartsRadiusAxis`, `Unstable_ChartsRotationAxis`, `ChartsRadialGrid`). Страница `radial` и `ChartsDataProvider` (без поверхности и плотов он бесполезен) переходят на этап 26 к композиции. `GaugeContainer` рисует части внутри `<svg>`: он собирает `MuiGaugeReferenceArc`, `MuiGaugeValueArc`, `MuiGaugeValueText` (ADR 0004, 0009), это первый сборщик SVG-детей. Отдельная страница Examples не делается: примеры — демо страниц графиков          |
| D29 | 2026-12-03 | Состояние графиков — вход и событие, не `model()`                                                                                                                      | `hiddenItems`, `highlightedItem`, `highlightedAxis`, `tooltipItem`, `tooltipAxis` — `input()` плюс событие `xChange` (`highlightedItemChange` ← `onHighlightChange`), а не `model()` по R1: MUI X считает любое заданное значение, `null` тоже, управляемым, и `model()` без привязки передавал бы `undefined` → значение → обратно, и график переставал бы сам вести подсказку и подсветку. `[(x)]` работает как обычно                                                                                                                                                                                                                                        |
| D30 | 2026-12-03 | Композиция графиков: общий сборщик SVG-частей, HTML-части сами                                                                                                         | `MuiChartsContainer` и `MuiChartsSurface` предоставляют один `CHARTS_SURFACE_COLLECTOR` и собирают графики, оси, сетку, опорные линии, подсветку, clip path и подсказку; `MuiChartsLegend` и `MuiChartsWrapper` — HTML, монтируются сами внутри `MuiChartsDataProvider` (контекст React доходит через scope). Подсказка собирается, но без сборщика монтируется сама (она рисуется порталом). Части SVG вне поверхности бросают понятную ошибку (`ɵrequireChartsSurface`). Контейнер в MUI X 9 называется `ChartsContainer`, поэтому `MuiChartsContainer`; `Unstable_`-имена радиальных компонентов не используются (есть стабильные экспорты из своих модулей) |
| D31 | 2026-12-04 | Tree View: вложенные элементы собирает сам элемент                                                                                                                     | `MuiSimpleTreeView` и каждый `MuiTreeItem` предоставляют один `TREE_ITEMS_COLLECTOR`; элемент регистрируется у ближайшего предка (`skipSelf`), поэтому дерево рисуется как `ul > li > ul > li`, а не как вложенные хосты Angular. `MuiTreeItem` вне дерева бросает понятную ошибку (`ɵrequireTreeView`). `injectTreeViewApiRef()` возвращает `{ apiRef, ready }`, как `injectGridApiRef()`; типы MUI делают методы API необязательными                                                                                                                                                                                                                          |
| D32 | 2026-12-04 | Scheduler: на этапе 28 только `EventCalendar`                                                                                                                          | `@mui/x-scheduler` в бете. Обёртка — `MuiEventCalendar` (generic-пропсы `EventCalendarProps<object, object>`, состояние `input()` + `xChange` по D29) и `injectEventCalendarApiRef()`. Отдельные виды, `StandaloneEvent` и части диалога события — строительные блоки для сборки своего календаря, их обёртки откладываются (по запросу или после 1.0). Peer `^9.0.0-beta.17` (диапазон `^9.0.0` не включает бета-версии)                                                                                                                                                                                                                                       |
| D33 | 2026-12-04 | Chat: на этапе 29 только `ChatBox`                                                                                                                                     | `@mui/x-chat` в альфе. Обёртка — `MuiChatBox`; отдельные части (`ChatMessageList`, `ChatComposer`, части сообщения и беседы, индикаторы) и headless-хуки/селекторы — строительные блоки, их обёртки откладываются (по запросу или после 1.0). Пара `activeConversationId`/`onActiveConversationChange` добавлена в `PAIRS` (`naming.cjs`), событие — `activeConversationIdChange`, чтобы работало `[(activeConversationId)]`. Peer `^9.0.0-alpha.23`                                                                                                                                                                                                            |
| D15 | 2026-11-29 | Типы outputs                                                                                                                                                           | Колбэк без параметров → `output()`; выпущенный аргумент угадывается по именам параметров (R5) — проверять при ревью обёртки                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |

## После 1.0 — Pro/Premium

- [ ] P0 `withMuiXLicense(key)`, опция `licenseKey` в `ng add`, секрет `MUI_X_LICENSE_KEY`
- [ ] P1 `x-data-grid-pro`
- [ ] P2 `x-data-grid-premium`
- [ ] P3 `x-date-pickers-pro`
- [ ] P4 `x-charts-pro` / premium
- [ ] P5 `x-tree-view-pro`
- [ ] P6 `x-scheduler-premium`

## Бэклог (решает пользователь)

- [ ] Angular CDK component harnesses
- [ ] `MuiDialogService`, `MuiSnackbarService`
- [ ] `ng update` миграции
- [ ] Visual regression превью
- [ ] `release-please`
- [ ] `size-limit`, stylelint
