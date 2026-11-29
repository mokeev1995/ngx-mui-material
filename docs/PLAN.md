> Статус: утверждён пользователем 2026-11-28. Изменения плана вносятся отдельными коммитами `docs(repo): …` с пометкой в разделе «Открытые вопросы и решения» [ROADMAP](ROADMAP.md).

# План: `ngx-mui-material` — MUI (Material UI + MUI X) для zoneless Angular 22+ на базе `ngx-react-interop`

## Context

Нужна npm-библиотека Angular-компонентов, которая оборачивает React-компоненты `@mui/material`, `@mui/x-data-grid`, `@mui/x-date-pickers`, `@mui/x-charts`, `@mui/x-tree-view`, `@mui/x-scheduler`, `@mui/x-chat`. Обёртки строятся на `ngx-react-interop@^1.0.0` (наш пакет, опубликован, исходники в `../angular-react-interop`).

Что получает Angular-разработчик:

- полный набор MUI без React-кода в своём приложении;
- signal-inputs и `model()` для двустороннего связывания;
- компоненты-контролы, которые сразу работают с Reactive, template-driven и Signal Forms, без дополнительных атрибутов;
- `ng-content` и шаблоны вместо render-props;
- общую тему;
- установку одной командой `ng add ngx-mui-material`.

На момент планирования репозиторий был пуст. Окружение разработки: Node 24.18, npm 10.9.8.

### Решения, принятые с пользователем

| Вопрос                        | Решение                                                                                                                                                                                             |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Платформа документации        | **NG-DOC** (`@ng-doc/*` 22.x, движок Vite)                                                                                                                                                          |
| Пакеты                        | **Один пакет `ngx-mui-material`** с secondary entry points; каждый `@mui/*` — optional peer dependency. Имя на npm свободно (проверено)                                                             |
| MUI X Pro/Premium             | **Сначала только Community (MIT)**, Pro/Premium — отдельные этапы после 1.0                                                                                                                         |
| Языки документации и примеров | **English + Russian**                                                                                                                                                                               |
| Установка                     | **`ng add ngx-mui-material`** (поставляемый схематик) + ручная установка как альтернатива                                                                                                           |
| Формы                         | Контролы сами подключают всё нужное для форм через host-директивы. На месте использования достаточно `formControlName` / `[formField]` / `ngModel`. Отдельная страница docs с полной демо-формой    |
| Angular / React               | Минимум Angular 22 (zoneless, только signal-API) и React 19                                                                                                                                         |
| Коммиты                       | Conventional Commits. Коммит в конце каждого этапа делается без запроса, затем ревью и коммит исправлений. **Push, создание GitHub-репозитория и `npm publish` — только с разрешения пользователя** |

### Сравнение платформ документации (для ADR 0003)

| Критерий                                 | NG-DOC (выбрано)                                                     | Analog SSG        | Storybook 10                              | Astro Starlight                  |
| ---------------------------------------- | -------------------------------------------------------------------- | ----------------- | ----------------------------------------- | -------------------------------- |
| Живые Angular-демо                       | да, исходники демо показываются автоматически (вкладки TS/HTML/SCSS) | да, всё вручную   | да                                        | острова, ограничения DI/zoneless |
| Playground по signal `input()`/`model()` | да, встроенный                                                       | нет               | Controls                                  | нет                              |
| API из TS-кода                           | да (`ng-doc.api.ts`, чипы input/model/output)                        | TypeDoc вручную   | частично                                  | нет                              |
| Поиск                                    | Orama, офлайн, стеммер для русского                                  | Pagefind          | слабый                                    | Pagefind                         |
| Лендинг/галерея как у mui.com            | свои маршруты до `NG_DOC_ROUTING`, `[sidebar]="false"`               | полностью своё    | плохо                                     | да                               |
| Многостраничные разделы как у Data Grid  | категории и подкатегории                                             | вручную           | дерево stories                            | да                               |
| i18n контента                            | нет встроенного: одна сборка на язык                                 | вручную           | addon                                     | есть                             |
| Риск                                     | молодой движок 22.x                                                  | много своего кода | неудобная навигация (мнение пользователя) | два фреймворка                   |

### Версии на старте (npm, 2026-11-28)

| Пакет                                               | Версия                                       |
| --------------------------------------------------- | -------------------------------------------- |
| Angular                                             | 22.3.0                                       |
| React                                               | 19.3                                         |
| TypeScript                                          | ~6.0                                         |
| Vitest                                              | 5.1.2                                        |
| `@mui/material`                                     | 9.6.0                                        |
| `@mui/x-data-grid`, `x-date-pickers`, `x-tree-view` | 9.18.0                                       |
| `@mui/x-charts`                                     | 9.18.1                                       |
| `@mui/x-scheduler`                                  | **9.0.0-beta.16**                            |
| `@mui/x-chat`                                       | **9.0.0-alpha.22**                           |
| `@mui/lab`                                          | 9.0.0-beta.11                                |
| `@ng-doc/*`                                         | 22.2.1 (только Angular ≥22 <23, Node ≥24.15) |
| `ngx-react-interop`                                 | 1.0.0                                        |
| ESLint / angular-eslint / typescript-eslint         | 10.16 / 22.8.0 / 8.72                        |
| Prettier                                            | 3.10                                         |
| Playwright                                          | 1.65                                         |
| lefthook / `@commitlint/cli`                        | 2.2 / 21.3                                   |
| cspell / knip                                       | 10.6 / 6.49                                  |
| publint / attw                                      | 0.3.25 / 0.18.5                              |

> Перед установкой каждого пакета смотрим актуальную версию (`npm view <pkg> version`) и записываем её в `package.json` с `^`. Для prerelease-пакетов (scheduler, chat, lab) версию фиксируем точно.

---

## 1. Архитектура

### 1.1 Слои

```
Angular-приложение пользователя (zoneless)
  provideMui(withMuiTheme(...), withDatePickers(...), withMuiFormErrors(...))    ← ngx-mui-material (core)
     └─ provideReactInterop(withReactProviders(ThemeProvider, LocalizationProvider, ...)) ← ngx-react-interop
  <mui-text-field formControlName="email" label="Email" />   ← ngx-mui-material/material
     ├─ hostDirectives: MuiDomAttributes, MuiFormControlBinding (CVA + статус контрола)
     └─ injectReactComponent(TextField, {...})   → портал в общее React-дерево (один root, общий контекст)
```

- Библиотека **не дублирует** interop. Монтирование, контексты, слоты, SSR берутся из `ngx-react-interop` (DRY). Наш код — обёртки, соглашения об именах, провайдеры MUI, директивы-интеграции (формы, роутер, атрибуты) и `ng add`.
- Зависимости:
  - `ngx-react-interop`, `react`, `react-dom`, `@angular/*` — peer;
  - все `@mui/*`, `@emotion/react`, `@emotion/styled` — **optional** peer (`peerDependenciesMeta`); пользователь ставит только нужные (или их ставит `ng add`).

### 1.2 Entry points (один пакет, `package.json` `exports` библиотеки)

| Import                                                      | Содержимое                                                                                                                                                                                                                                           | Peer                  |
| ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| `ngx-mui-material`                                          | `provideMui`, `withMuiTheme`, `withCssBaseline`, `withStyledEngine`, `withMuiFormErrors`, `provideMuiScope`, `MuiProps`, `MuiDomAttributes`, `MuiFormControlBinding`, `injectMuiTheme`, `muiMediaQuery`, `injectColorScheme`, внутренние хелперы `ɵ` | `@mui/material`       |
| `ngx-mui-material/material`                                 | все компоненты Material UI                                                                                                                                                                                                                           | `@mui/material`       |
| `ngx-mui-material/router`                                   | `MuiRouterLink` (`muiRouterLink`)                                                                                                                                                                                                                    | `@angular/router`     |
| `ngx-mui-material/testing`                                  | `provideMuiTesting()` (без анимаций и ripple)                                                                                                                                                                                                        | —                     |
| `ngx-mui-material/lab` _(уточнить у пользователя, этап 19)_ | Masonry, Timeline, TabContext                                                                                                                                                                                                                        | `@mui/lab`            |
| `ngx-mui-material/x-data-grid`                              | `MuiDataGrid`, шаблоны ячеек, toolbar-компоненты, `injectGridApiRef`                                                                                                                                                                                 | `@mui/x-data-grid`    |
| `ngx-mui-material/x-date-pickers`                           | `withDatePickers`, все Community-пикеры                                                                                                                                                                                                              | `@mui/x-date-pickers` |
| `ngx-mui-material/x-charts`                                 | графики                                                                                                                                                                                                                                              | `@mui/x-charts`       |
| `ngx-mui-material/x-tree-view`                              | SimpleTreeView, RichTreeView, TreeItem                                                                                                                                                                                                               | `@mui/x-tree-view`    |
| `ngx-mui-material/x-scheduler`                              | EventCalendar (`@experimental`)                                                                                                                                                                                                                      | `@mui/x-scheduler`    |
| `ngx-mui-material/x-chat`                                   | ChatBox и составные части (`@experimental`)                                                                                                                                                                                                          | `@mui/x-chat`         |

Схематики пакета (`ng add`) лежат не в entry point, а в `projects/ngx-mui-material/schematics` и указываются полем `"schematics"` в `package.json` библиотеки (§1.10).

Правила границ (ESLint `no-restricted-imports`):

- entry points импортируют друг друга только по имени пакета;
- `material` не импортирует `x-*`;
- `x-*` может импортировать `ngx-mui-material` (core) и `ngx-mui-material/material`;
- `ngx-mui-material/testing` импортируют только спеки;
- `schematics` не импортирует runtime-код библиотеки.

### 1.3 Анатомия обёртки (эталон)

```ts
// projects/ngx-mui-material/material/src/button/button.ts
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import Button, { type ButtonProps } from '@mui/material/Button';
import { injectReactComponent } from 'ngx-react-interop';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';

/**
 * Material UI `Button`. Content becomes `children`; `<ng-template reactSlot="startIcon">` sets an icon.
 * @see https://mui.com/material-ui/react-button/
 */
@Component({
  selector: 'mui-button',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiButton {
  readonly variant = input<ButtonProps['variant']>();
  readonly color = input<ButtonProps['color']>();
  readonly size = input<ButtonProps['size']>();
  readonly loading = input<ButtonProps['loading']>();
  // ...все остальные собственные props MUI (генерируются схематиком, проверяются check:props)
  protected readonly react = injectReactComponent(Button);
}
```

Обязательные правила для **каждой** обёртки:

1. **Файлы и имена.** Файл `.ts` (не `.tsx`), имя без суффикса типа (`button.ts` → `MuiButton`). Селектор — `mui-<kebab-name>` (`mui-data-grid`, `mui-date-picker`). Класс — `Mui<ReactName>`.
2. **Метаданные компонента.** `standalone` (по умолчанию), `ChangeDetectionStrategy.OnPush`, `host: { style: 'display: contents' }`.
3. **Шаблон.** `template: '<ng-content />'`, если у компонента есть `children` или ReactNode-слоты; иначе `template: ''`.
4. **Только signal API:** `input()`, `input.required()`, `model()`, `output()`, `contentChild(ren)()`, `viewChild()`, `inject()`, `host: {}`. Декораторы `@Input/@Output/@ViewChild/@ContentChild/@HostBinding/@HostListener` и `NgZone` запрещены ESLint-ом.
5. **Inputs.** Обёртка объявляет **все собственные props** MUI-компонента — объявленные в `@mui/*`, без DOM-атрибутов, унаследованных из `@types/react`. Имена и типы те же: `XProps['name']`. Исключения перечисляются тегом JSDoc `@muiExclude name — причина` над классом. Полноту проверяет `npm run check:props`.
6. **Стилизация.** `sx`, `className`, `slots`, `slotProps`, `classes` — обычные inputs. Атрибут `class` на хосте не стилизует MUI-элемент: у хоста `display: contents`. Это документируется; для стилей используются `className` и `sx`.
7. **DOM-атрибуты.**
   - `id`, `aria-label`, `aria-labelledby`, `aria-describedby`, `title`, `tabindex`, `role`, `data-testid` передаются в React через общую host-директиву `MUI_DOM_ATTRIBUTES` (`MuiDomAttributes`). Она снимает эти атрибуты с хоста host-биндингом `[attr.x]: 'null'`, поэтому `id` не дублируется.
   - Контролы, у которых MUI ставит `aria-*` не туда (TextField кладёт их на корневой `div`), объявляют `MUI_MANUAL_DOM_ATTRIBUTES` в `providers` и сами кладут `MuiDomAttributes.attributes()` на внутренний элемент (ROADMAP D9).
   - Любые другие props передаются через `[muiProps]="{ ... }"` (директива `MuiProps`, построена на `contributeReactProps`).
8. **Нативные DOM-события.** `onClick`, `onKeyDown`, `onMouseEnter`, `onFocus`, `onBlur` и т. п. **не** оборачиваются в outputs. React рендерит в портал внутри хоста, события всплывают по DOM, поэтому в шаблоне пишут `(click)`, `(keydown)`, `(focusin)`/`(focusout)`. Каждый спек это проверяет.
9. **Колбэки.**
   - `on*` из собственных props становятся outputs или `model()` по таблице имён (§1.4).
   - Колбэки без префикса `on` (`getOptionLabel`, `renderCell`, `valueFormatter`, `getRowId`, `isOptionEqualToValue`) остаются inputs-функциями.
10. **ReactNode-props и render-props.**
    - ReactNode-props (`startIcon`, `label`, `title`, `action`, `avatar`, `icon` …) принимают строку через input или Angular-шаблон через `<ng-template reactSlot="startIcon">` (`ReactSlot` из `ngx-react-interop`).
    - Render-props `render*(…)` принимают шаблоны `<ng-template reactSlot="renderX" [reactSlotParams]="[...]">`.
    - Если MUI ждёт от render-prop элемент с проброшенными props (`Autocomplete.renderOption`), обёртка оборачивает шаблон через `AngularTemplate`, как `autocomplete.ts` в showcase interop.
11. **Контролы форм** дополнительно следуют §1.6.
12. **TSDoc:**
    - у класса — описание и `@see` со ссылкой на страницу MUI;
    - у каждого input/output, семантика которого отличается от React, — подробное описание;
    - у остальных inputs — одна строка (`/** MUI `variant` prop. */`).

### 1.4 Таблица имён outputs (ADR 0002, единственный источник — `tools/schematics/naming.cjs`)

Правила применяются по порядку, срабатывает первое подходящее:

| #   | React                                                                                         | Angular                                                                                                                                                                                                                                               | Пример                                                                                                                                                 |
| --- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| R1  | пара `x` + `onXChange(value, …)`                                                              | `x = model<T>()`, двустороннее связывание `[(x)]`                                                                                                                                                                                                     | DataGrid `paginationModel`/`onPaginationModelChange` → `[(paginationModel)]`; `rowSelectionModel`, `sortModel`, `filterModel`, `columnVisibilityModel` |
| R2  | значение (`value`, `checked`, `expanded`, `page`) + `onChange(event, value)`                  | `value = model<T>()` (или `checked`/`expanded`/`page`); значение для emit берётся из аргументов колбэка (`map`)                                                                                                                                       | Slider, Tabs, ToggleButtonGroup, Accordion (`expanded`), Pagination (`page`), Checkbox (`checked`), пикеры                                             |
| R3  | `onFoo`, где `foo` — имя нативного DOM-события (список из `@angular-eslint/no-output-native`) | имя из таблицы переименований: `close→closed`, `open→opened`, `change→changed`, `select→selected`, `toggle→toggled`, `input→inputChanged`, `submit→submitted`, `scroll→scrolled`, `load→loaded`, `error→errored`, `reset→cleared`, `cancel→cancelled` | Dialog `onClose` → `(closed)` с `reason`; DatePicker `onError` → `(errored)`                                                                           |
| R4  | любой другой `onFooBar`                                                                       | `fooBar`                                                                                                                                                                                                                                              | Chip `onDelete` → `(delete)`; Autocomplete `onInputChange` → `(inputChange)`; DataGrid `onRowClick` → `(rowClick)`; Picker `onAccept` → `(accept)`     |
| R5  | колбэк с несколькими аргументами                                                              | emit одного значения. Если нужно больше одного аргумента — объект `{ event, value, reason, details }`, иначе только значимый аргумент                                                                                                                 | Dialog `(closed)` → `reason`; Autocomplete `(valueChange)` → `value`                                                                                   |

`open` у диалогов и меню остаётся обычным `input()` — MUI-семантика «решает родитель». Это описано в гайде _Events and two-way binding_.

### 1.5 Компоненты, которые инспектируют `children` (ADR 0004)

ADR 0008 interop: React-компонент, который клонирует или перебирает `children`, видит один непрозрачный child. В MUI это:

- `Tabs`, `Select`, `Breadcrumbs`, `AvatarGroup`, `BottomNavigation`, `SpeedDial`;
- `Accordion` (первый child = summary);
- `Stepper` (индексы шагов);
- `FormControlLabel` (клонирует prop `control`);
- `ToggleButtonGroup`, `MenuList`, `ButtonGroup` — проверить, возможно уже на контексте.

Решение (подтверждено спайками S3, S7, S9 — ADR 0004): **декларативные дети, которых собирает родитель**. Сбор нужен не только для React-родителей, которые клонируют детей. Он нужен и там, где важна связь DOM-родителя с ребёнком: SVG-композиция Charts (иначе React создаёт `<rect>` в HTML-namespace), списки и таблицы (иначе `ul > span > mui-list-item > li` — нарушения axe `list`/`listitem`, пустой `table.rows`), меню и ImageList. Содержимое собранного ребёнка передаётся через `<ng-template #content><ng-content /></ng-template>` в его собственном шаблоне. Родитель рендерит его через `AngularTemplate`, и вложенные обёртки видят контекст родителя.

> Открытый вопрос Q10 (ADR 0004): собранному ребёнку нужен маппинг props без монтирования. В `ngx-react-interop@1.0.0` публичного API для этого нет. Предпочтительно добавить `injectReactProps()` в interop 1.1 (только с согласия пользователя). До решения используется собственный маппинг в core за `ɵcollectableChild()`.

- Родитель (`MuiTabs`) объявляет `provide: MUI_CHILD_COLLECTOR` и собирает детей через `contentChildren(MuiTab)`.
- Дочерний компонент (`MuiTab`) инжектит коллектор (`optional: true`). Если коллектор есть, ребёнок **не монтирует** свой React-портал. Вместо этого он отдаёт `props: Signal<TabProps>` и свои `TemplateRef`-слоты.
- Родитель сам рендерит `createElement(Tab, child.props())` для каждого ребёнка. Клонирование в MUI работает, а синтаксис для пользователя остаётся естественным: `<mui-tabs [(value)]="tab"><mui-tab label="One" /></mui-tabs>`.
- Собранный ребёнок остаётся настоящим Angular-компонентом, поэтому его host-директивы работают. В том числе `MuiFormControlBinding`: `<mui-form-control-label label="Agree"><mui-checkbox formControlName="agree" /></mui-form-control-label>` (§1.6).
- Общий примитив — `ɵinjectChildCollector()` / `ɵcollectableChild()` в core (DRY). Тестируется один раз, его переиспользуют все такие компоненты.
- Запасной путь, если спайк провалится: data-driven API `[items]` + `<ng-template muiItem let-item>`.

Аудит «инспектирует ли компонент children» делается для **каждого** компонента с детьми на его этапе: `grep -n "Children\|cloneElement"` по исходнику `node_modules/@mui/material/<Comp>/<Comp>.js`. Результат — в колонке _Children_ в ROADMAP.

### 1.6 Компоненты-контролы для форм (ADR 0005)

#### Цель

Контрол сам подключает всё для форм. На месте использования не нужно ничего, кроме директивы формы:

```html
<mui-text-field label="Email" formControlName="email" />
<!-- Reactive Forms -->
<mui-text-field label="Email" [(ngModel)]="email" name="email" />
<!-- template-driven -->
<mui-text-field label="Email" [formField]="form.email" />
<!-- Signal Forms -->
<mui-text-field label="Email" [(value)]="email" />
<!-- без форм -->
```

Ошибки валидации, `required`, `disabled`, состояние «touched» и «pending» показываются автоматически (`error`, `helperText`, звёздочка у label, `disabled`).

#### Почему не `reactValueAccessor` из interop как host-директива

Вариант проверен по исходнику `ngx-react-interop@1.0.0`, `forms/src/lib/react-value-accessor.ts`. Подключить `ReactValueAccessor` в `hostDirectives` контрола нельзя по двум причинам:

1. Опции (`valueProp`, `changeProp`, `extract`) задаются только input-ом `reactValueAccessor`. Host-компонент не может выставить inputs своей host-директивы, а DI-токена для опций нет.
2. Директива **всегда** вкладывает `value: this.value() ?? ''` через `contributeReactProps`, а вклады директив побеждают маппинг обёртки (ADR 0003 interop). Без подключённой формы она перетирает `[(value)]` пустой строкой.

Поэтому делаем свою host-директиву на основе `model()` (вариант A). Вариант B — доработать interop до 1.1: DI-токен опций и вклад props только после `registerOnChange`. Это изменение соседнего репозитория, оно делается **только с согласия пользователя**. В ADR 0005 описываем оба варианта.

#### Вариант A — устройство (по умолчанию, проверяется спайком S4)

```ts
// projects/ngx-mui-material/material/src/text-field/text-field.ts
@Component({
  selector: 'mui-text-field',
  template: '<ng-content />',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding],
  providers: [provideMuiValueHost(() => MuiTextField)],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiTextField implements FormValueControl<string> {
  // контракт Signal Forms (точный состав полей сверяется с Angular 22 в S4)
  readonly value = model('');
  readonly touched = input(false); // Signal Forms: touched — input, touch — output
  readonly touch = output();
  readonly disabled = input(false);
  readonly readonly = input(false);
  readonly required = input(false);
  readonly invalid = input(false);
  readonly pending = input(false);
  readonly errors = input<readonly ValidationError[]>([]);
  readonly name = input<string>();
  // собственные props MUI
  readonly label = input<TextFieldProps['label']>();
  readonly helperText = input<TextFieldProps['helperText']>();
  readonly error = input<TextFieldProps['error']>();
  // ...
  private readonly field = injectMuiFieldState(this); // слияние: inputs + Signal Forms + Reactive/ngModel
  protected readonly react = injectReactComponent(TextField, {
    exclude: ['errors', 'touched', 'invalid', 'pending', 'readonly'],
    outputs: { valueChange: { prop: 'onChange', map: (e) => e.target.value } },
    props: () => ({ ...this.field.props(), onBlur: () => this.field.markTouched() }),
  });
}
```

Составные части (core, `src/lib/forms/`; каждая — отдельная единица со своими тестами, SRP):

| Единица                                                                   | Ответственность                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `MuiValueHost<T>` + `provideMuiValueHost(() => Cmp)`                      | Интерфейс контрола: `value` (или `checked`) — `ModelSignal`, `touch` — `OutputRef<void>` (в Angular 22 `touched` — это input, а сигнал о касании — output `touch`). DI-токен `MUI_VALUE_HOST` с `useExisting` (DIP: директива зависит от интерфейса, а не от конкретного компонента)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `MuiFormControlBinding` (host-директива, публичная — для своих контролов) | 1) В конструкторе `inject(NgControl, { self: true, optional: true })`; `ngControl.valueAccessor = this` — **только если `ngControl instanceof NgControl`** (Reactive/template-driven). `[formField]` подставляет свой `InteropNgControl`: если выставить ему accessor, Signal Forms уйдут в CVA-путь и потеряют `FormValueControl` (S4). Host читается лениво через `Injector` (иначе цикл NG0200: директива создаётся раньше компонента). 2) `writeValue(v)` — под флагом `writing` вызывает `host.value.set(v)`, чтобы не эмитить обратно. 3) Подписка `host.value.subscribe(v => !writing && onChange(v))` — один раз на всё время жизни (Angular повторно вызывает `registerOnChange(noop)` при уничтожении). 4) `host.touch` вызывает `onTouched()`. 5) `setDisabledState(d)` — `formDisabled.set(d)`. 6) Статус контрола — сигналы из `ngControl.control.events` (подключение через microtask после регистрации: у `formControlName` `control` появляется позже): `controlInvalid`, `controlTouched`, `controlDirty`, `controlPending`, `controlErrors`, `controlRequired` (`hasValidator(Validators.required)`). 7) `submitted` — из ближайшего `FormGroupDirective`/`NgForm` (`ngSubmit`) |
| `injectMuiFieldState(host)`                                               | `computed` итоговых props: `disabled = host.disabled() \|\| formDisabled()`, `required`, `error` (явный input `error` > стратегия показа ошибок), `helperText` (явный input > первое сообщение ошибки > исходный helperText), `readOnly` → `slotProps.input.readOnly`, `pending` → индикатор (для TextField — `CircularProgress` в adornment), `name`, `aria-invalid`, `aria-required`. Источники ошибок: Signal Forms (`errors`, `touched`, `invalid`, `pending` — inputs, их выставляет `[formField]`) и Reactive/ngModel (сигналы `MuiFormControlBinding`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `withMuiFormErrors({ messages, showWhen })`                               | Feature `provideMui`. `messages` — словарь `{ required: 'Required', minlength: ({ requiredLength }) => … , email: …, [key]: string \| (error) => string }` для Reactive-ошибок (у Signal Forms есть `message`, у них приоритет). `showWhen`: `'touched'` (по умолчанию) \| `'dirty'` \| `'submitted'` \| `(state) => boolean` — аналог `ErrorStateMatcher` в Angular Material. Сообщения переводимы: фабрика может вызвать `inject(LOCALE_ID)` или наш `t()`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `formErrorProps()` из `ngx-react-interop/forms`                           | используется внутри `injectMuiFieldState` для Signal Forms (DRY, не пишем своё)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

Правила для контролов:

- Синхронный `ApplicationRef.tick()` после emit делает interop (ADR 0010 interop). Тест «быстрый ввод 20 символов не теряется» обязателен для TextField, Autocomplete (input) и NumberField.
- Output `touch` (контрол помечается touched) эмитится по `onBlur` (для пикеров — при закрытии popper и `onBlur` поля, для Slider — по `onChangeCommitted`, для Checkbox/Switch/Radio — по `onBlur`).
- `FormCheckboxControl` (`checked = model<boolean>()`) — у Checkbox и Switch. `MuiFormControlBinding` работает с `checked` через `provideMuiValueHost(() => MuiCheckbox, { valueKey: 'checked' })`.
- `Radio` сам контролом не является — контрол `RadioGroup`. Также `FormControlLabel`, `FormControl`, `FormGroup`, `FormLabel`, `FormHelperText`, `InputLabel` — оформление, без привязки к форме.
- Контролы внутри `mui-form-control-label` собираются родителем (§1.5), но остаются Angular-компонентами: `formControlName` ставится на сам `mui-checkbox`/`mui-switch`/`mui-radio-group`.
- Свой контрол из примитивов MUI (например Transfer List) делается тем же способом: `hostDirectives: [MuiFormControlBinding]` + `provideMuiValueHost`. Это описано на странице Forms.

Перечень контролов и тип значения:

| Контрол                                                                                                                                                                                                                     | `value`                                                | Контракт            |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------- |
| `mui-text-field`, `mui-input`, `mui-outlined-input`, `mui-filled-input`, `mui-input-base`, `mui-textarea-autosize`                                                                                                          | `string`                                               | FormValueControl    |
| `mui-number-field` (если есть в версии MUI)                                                                                                                                                                                 | `number \| null`                                       | FormValueControl    |
| `mui-select`                                                                                                                                                                                                                | `T \| T[]` (`multiple`)                                | FormValueControl    |
| `mui-native-select`                                                                                                                                                                                                         | `string`                                               | FormValueControl    |
| `mui-autocomplete`                                                                                                                                                                                                          | `T \| null`, `T[]` (`multiple`), `string` (`freeSolo`) | FormValueControl    |
| `mui-checkbox`, `mui-switch`                                                                                                                                                                                                | `boolean` (`checked`)                                  | FormCheckboxControl |
| `mui-radio-group`                                                                                                                                                                                                           | `string`                                               | FormValueControl    |
| `mui-slider`                                                                                                                                                                                                                | `number \| number[]`                                   | FormValueControl    |
| `mui-rating`                                                                                                                                                                                                                | `number \| null`                                       | FormValueControl    |
| `mui-toggle-button-group`                                                                                                                                                                                                   | `T \| T[] \| null`                                     | FormValueControl    |
| все `*-date-picker`, `*-time-picker`, `*-date-time-picker`, `date-field`, `time-field`, `date-time-field`, `date-calendar`, `month-calendar`, `year-calendar`, `time-clock`, `digital-clock`, `multi-section-digital-clock` | `TDate \| null` (тип адаптера)                         | FormValueControl    |

Тесты, обязательные для **каждого** контрола (общий хелпер `describeFormControlContract` в `projects/ngx-mui-material/test/forms-contract.ts`):

1. `[(value)]` без форм работает и не перетирается.
2. `formControl` / `formControlName`: `setValue` → MUI показывает значение; ввод пользователя → `control.value`; `disable()`/`enable()`; `touched` по blur; `reset()`.
3. `ngModel` (template-driven) — те же сценарии.
4. `[formField]` (Signal Forms) — значение, `disabled`, `readonly`, `required`, ошибки с `message`, `touched`.
5. Ошибки показываются согласно `showWhen` (`touched` / `dirty` / `submitted`), сообщения берутся из `withMuiFormErrors`.
6. Явные inputs `error`/`helperText` имеют приоритет над автоматическими.
7. `pending` (асинхронный валидатор) отображается.
8. Контрол внутри `mui-form-control-label` (если применимо) работает с формой.
9. Нет утечек подписок после destroy.

Спайк S4 подтвердил вариант A: работают `[(value)]` без форм, `formControlName`, `ngModel` и `[formField]` (через `FormValueControl`). Запасной путь не нужен (ADR 0005).

#### Страница документации «Forms» (Integration → Forms)

Состоит из гайда и большого демо (этап 24, наполняется по мере появления контролов).

Сценарии — каждый раздел страницы с отдельным живым демо и исходником:

1. Значение без форм — `[(value)]`, `[(checked)]`.
2. Signal Forms — `form()`, `[formField]`, схема валидации.
3. Reactive Forms — `FormGroup`, `formControlName`, `FormArray`.
4. Template-driven — `ngModel`.
5. Сообщения об ошибках — `withMuiFormErrors`, локализация сообщений EN/RU.
6. Когда показывать ошибки — `showWhen: touched | dirty | submitted`, переключатель в демо.
7. `disabled` и `readonly` — для поля и для всей формы.
8. Асинхронная валидация — «email занят», debounce, индикатор `pending`.
9. Кросс-полевая валидация — пароль и подтверждение.
10. Динамические поля — список телефонов, add/remove (`FormArray` и signal-массив).
11. Серверные ошибки после submit — привязка к полям и общая ошибка формы.
12. Состояния отправки — loading, успех, ошибка, retry, reset.
13. Фокус на первое невалидное поле при submit.
14. Свой контрол — Transfer List с `MuiFormControlBinding`.

**Главное демо — «Event registration» (полная форма со всеми типами контролов):**

- Поля:
  - TextField: имя (required, minLength 2), email (required, email, async «уже зарегистрирован» для `taken@example.com`), пароль с кнопкой показать/скрыть в adornment (minLength 8, pattern), подтверждение пароля (кросс-полевая проверка), о себе (multiline, maxLength 500 со счётчиком в helperText);
  - NumberField: количество гостей 1–10;
  - Select: страна;
  - Select `multiple` с chips: интересы;
  - NativeSelect: размер футболки;
  - Autocomplete: город (асинхронная загрузка через `resource()` из фейкового API);
  - Autocomplete `multiple freeSolo`: навыки;
  - RadioGroup: тариф (Free/Pro/Business);
  - ToggleButtonGroup: способ связи (email/phone/chat), required;
  - Checkbox: группа каналов уведомлений (`FormGroup`, минимум один) и «Согласен с условиями» (requiredTrue);
  - Switch: подписка на рассылку;
  - Slider (range): бюджет;
  - Rating: «насколько вы опытны»;
  - DatePicker: дата рождения (не в будущем, 18+);
  - TimePicker: удобное время звонка;
  - DateTimePicker: время слота мероприятия (только будущее, рабочие часы);
  - динамический список телефонов (add/remove, маска-паттерн).
- Панель управления демо (над формой):
  - реализация: Signal Forms / Reactive Forms / template-driven — три компонента-демо с одинаковым UI, общая конфигурация полей и общий фейковый API (DRY);
  - `variant` полей: outlined / filled / standard;
  - `size`: small / medium;
  - когда показывать ошибки: touched / dirty / submitted;
  - результат отправки: success / server validation error / network error.
- Фейковая отправка — `FakeRegistrationApi` (Angular-сервис демо):
  - задержка 1200 мс (`setTimeout` + `Promise`);
  - во время отправки форма disabled, у кнопки Submit `loading`, сверху `LinearProgress`.
- Результаты отправки:
  - **success** — `Snackbar` с `Alert severity="success"` и карточка «Submitted data» с JSON значений, кнопка «Register another» (reset);
  - **server validation error** — ошибки на полях email («already registered») и city, `Alert severity="error"` над формой со списком ошибок-ссылок (клик фокусирует поле), фокус на первом поле с ошибкой;
  - **network error** — `Alert severity="error"` с кнопкой Retry, данные формы сохраняются;
  - при попытке отправить невалидную форму: все поля помечаются touched, показывается сводка ошибок, фокус на первом невалидном.
- Тексты демо — через `t()` (EN/RU), сообщения валидации переводятся.
- Проверки: e2e `forms.e2e.ts` (заполнение, все три результата, все три реализации, переключатель `showWhen`, клавиатурная навигация, axe). Unit-тест docs проверяет, что главное демо использует **каждый** селектор из каталога с флагом `formControl: true` (`check:catalog` тоже это проверяет).

### 1.7 Провайдеры и тема (core)

```ts
provideMui(
  withMuiTheme(() => inject(AppTheme).muiTheme()), // Theme | () => Theme (сигналы → реактивно)
  withCssBaseline({ enableColorScheme: true }),
  withStyledEngine({ injectFirst: true }), // nonce берётся из Angular CSP_NONCE
  withMuiFormErrors({ messages: { required: 'Required' }, showWhen: 'touched' }),
);
provideMuiScope(withMuiTheme(darkTheme)); // route-level (provideReactScope)
// x-date-pickers:
provideMui(
  withMuiTheme(theme),
  withDatePickers({ dateAdapter: AdapterDayjs, adapterLocale: 'ru' }),
);
```

- `provideMui(...features)` раскрывается в `provideReactInterop(withReactProviders(...))` из interop. Порядок провайдеров фиксирован: StyledEngine/Emotion cache → ThemeProvider → CssBaseline → LocalizationProvider → прочие. Фичи сортируются по `kind`, а не по порядку аргументов; это покрыто тестом. `withMuiFormErrors` — только Angular-провайдер (токен `MUI_FORM_ERRORS`), React-провайдеров не добавляет.
- `injectColorScheme()` перенесён на этап 17 (ROADMAP D7).
- `injectMuiTheme(): Signal<Theme>` — та же тема, что у React-провайдера, для Angular-кода.
- `muiMediaQuery(q | (theme) => q): Signal<boolean>` — аналог `useMediaQuery`: `matchMedia`, на сервере `false`, слушатель снимается через `DestroyRef`.
- `injectColorScheme()` — `{ mode: Signal, setMode }` поверх `useColorScheme` (для тем на CSS-переменных).

### 1.8 SSR

- Код SSR-safe по правилам interop: нет `window`/`document` на уровне модуля, DOM только через `inject(DOCUMENT)`.
- Документацию пререндерит NG-DOC. С `provideReactInteropServer()` в `app.config.server.ts` docs проверяют серверный рендер **каждой** страницы (dogfooding). Стили Emotion на сервере проверяет спайк S5 по рецепту из SSR-гайда interop.
- Если пререндер с React-разметкой окажется нестабильным, docs переходят на CSR-пререндер, а SSR покрывается отдельным `projects/ssr-app` (этап 30). Решение фиксируется в ADR 0006.

### 1.9 Тестирование

| Уровень            | Где                                                 | Инструмент                                                                    | Что                                                                                                                               |
| ------------------ | --------------------------------------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Unit (jsdom)       | `*.spec.ts` рядом с кодом                           | `@angular/build:unit-test` (Vitest 5, jsdom), `ng test ngx-mui-material`      | контракт обёртки, контракт контрола форм, слоты, именование событий, SSR-платформа                                                |
| Unit (браузер)     | `*.browser.spec.ts`                                 | тот же builder, конфигурация `browser` (`browsers: ['chromium']`, Playwright) | всё, что зависит от layout: виртуализация DataGrid, размеры Charts, Popper/Tooltip, drag в Slider, Drawer                         |
| Схематики (dev)    | `tools/schematics/**/*.spec.cjs`                    | Vitest + `SchematicTestRunner`                                                | генераторы обёрток, entry points, страниц                                                                                         |
| Схематики (ng add) | `projects/ngx-mui-material/schematics/**/*.spec.ts` | Vitest + `SchematicTestRunner` на workspace от `@schematics/angular`          | установка, правка `app.config.ts`, идемпотентность                                                                                |
| Smoke `ng add`     | CI job `ng-add`                                     | `npm pack` + `ng new` + `ng add <tgz>` + `ng build` + Playwright              | реальная установка в чистое приложение                                                                                            |
| Типы               | `expectTypeOf` в спеках, `npm run typecheck`        | tsc                                                                           | типы inputs/outputs/model                                                                                                         |
| Полнота API        | `npm run check:props`                               | `tools/check-props.mjs` (TS compiler API)                                     | каждый собственный prop MUI покрыт input/output/model или `@muiExclude`                                                           |
| Каталог            | `npm run check:catalog`                             | `tools/check-catalog.mjs`                                                     | у каждого экспорта есть spec, страница docs EN+RU, демо, превью, запись в каталоге и ROADMAP; каждый контрол есть в демо-форме    |
| E2E docs           | `projects/docs/e2e/*.e2e.ts`                        | Playwright + `@axe-core/playwright`                                           | каждая страница каталога открывается без ошибок консоли, демо видны, axe без critical/serious, переключение языка, сценарии формы |

Общий хелпер контракта обёртки `projects/ngx-mui-material/test/contract.ts` — `describeWrapperContract({ wrapper, selector, inputs: { name: [a, b] }, outputs?, content? })` — генерирует тесты:

1. рендерится MUI-разметка (`.Mui<Comp>-root`);
2. каждый input из выборки меняет prop **на месте**: DOM-узел тот же (`expect(after).toBe(before)`);
3. outputs и `model` эмитят;
4. нативный `(click)` на хосте срабатывает один раз;
5. `MUI_DOM_ATTRIBUTES`: `id` и `aria-label` на MUI-элементе, на хосте их нет;
6. destroy снимает портал;
7. при `PLATFORM_ID = 'server'` ошибок нет.

Для контролов дополнительно — `describeFormControlContract` (§1.6).

Порог покрытия — ≥ 90 % (statements/branches/functions/lines), гейт `test:coverage`. Хелперы:

- `flush()` = `flushReact` из `ngx-react-interop/testing`;
- `IS_REACT_ACT_ENVIRONMENT` выставляется в `test/setup.ts`;
- `provideMuiTesting()` выключает transitions и ripple.

### 1.10 Установка через `ng add` (ADR 0011)

`ng add ngx-mui-material` — основной способ установки; ручная установка описана как альтернатива.

Устройство:

- Исходники: `projects/ngx-mui-material/schematics/` (TypeScript).
  - `collection.json` — `ng-add`;
  - `ng-add/index.ts`, `ng-add/schema.json` (с `x-prompt`), `ng-add/versions.ts`;
  - `utils/`;
  - `tsconfig.json` (CommonJS, outDir `dist/ngx-mui-material/schematics`).
- Сборка — `npm run build:schematics` (`tsc -p projects/ngx-mui-material/schematics/tsconfig.json` + копирование `collection.json`/`schema.json` скриптом `tools/copy-schematic-assets.mjs`); входит в `npm run build` после `ng build ngx-mui-material`.
- `package.json` библиотеки:
  - `"schematics": "./schematics/collection.json"`;
  - `"ng-add": { "save": "dependencies" }`;
  - `"ng-update"` — в бэклоге (миграции).
- `versions.ts` генерируется при сборке из `peerDependencies` библиотеки. Это единственный источник версий, без дублирования (DRY).

Опции `schema.json` (все с `x-prompt`, кроме `project`):

| Опция         | Тип                                                                                                                                                              | По умолчанию    | Действие                                                                                                      |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------- |
| `project`     | string                                                                                                                                                           | default project | целевое приложение                                                                                            |
| `packages`    | multiselect: `x-data-grid`, `x-date-pickers`, `x-charts`, `x-tree-view`, `x-scheduler` (experimental), `x-chat` (experimental), `lab` (если этап 19 подтверждён) | `[]`            | ставит соответствующие `@mui/x-*`                                                                             |
| `dateAdapter` | `dayjs` \| `date-fns` \| `luxon` \| `moment`                                                                                                                     | `dayjs`         | только при `x-date-pickers`: ставит библиотеку дат, добавляет `withDatePickers({ dateAdapter })`              |
| `theme`       | `light` \| `dark` \| `system`                                                                                                                                    | `light`         | генерирует `src/app/mui-theme.ts` (`createTheme`, при `system` — `colorSchemes: { light: true, dark: true }`) |
| `cssBaseline` | boolean                                                                                                                                                          | `true`          | `withCssBaseline()`                                                                                           |
| `font`        | `fontsource` \| `google-fonts` \| `none`                                                                                                                         | `fontsource`    | `@fontsource/roboto` + импорт в `styles` или `<link>` Roboto в `index.html`                                   |
| `icons`       | boolean                                                                                                                                                          | `false`         | ставит `@mui/icons-material`                                                                                  |
| `formErrors`  | boolean                                                                                                                                                          | `true`          | `withMuiFormErrors()` с английскими сообщениями по умолчанию                                                  |
| `strictMode`  | boolean                                                                                                                                                          | `false`         | `withStrictMode()` interop в dev-конфигурации                                                                 |

Шаги `ng-add` (каждый — отдельная функция-`Rule`, у каждой свой тест):

1. Проверить проект: application, Angular ≥ 22, `bootstrapApplication` (standalone). Иначе понятная ошибка `SchematicsException`.
2. Добавить в `package.json` приложения:
   - `dependencies`: `react`, `react-dom`, `ngx-react-interop`, `@mui/material`, `@emotion/react`, `@emotion/styled` и выбранные `@mui/x-*`, библиотеку дат, `@fontsource/roboto`, `@mui/icons-material`;
   - `devDependencies`: `@types/react`, `@types/react-dom` (типы MUI нужны в `.d.ts` обёрток);
   - запланировать `NodePackageInstallTask`.
3. Добавить провайдер через `addRootProvider` из `@schematics/angular/utility`: `provideMui(withMuiTheme(muiTheme), withCssBaseline(), withMuiFormErrors(), withDatePickers({...}))`. Импорты добавляются автоматически.
4. Сгенерировать `mui-theme.ts` (шаблон `files/__name@dasherize__.ts.template`).
5. Добавить шрифт (styles или `index.html`).
6. Вывести итог: что поставлено и куда смотреть дальше (ссылка на docs).

Повторный запуск не дублирует провайдеры и импорты (идемпотентность — тест). Каждый этап MUI X (21, 22, 25, 27, 28, 29) расширяет `ng-add` своим пакетом: тест + запись в ROADMAP.

---

## 2. Структура репозитория

```
ngx-mui-material/
├─ angular.json · package.json · package-lock.json · tsconfig.json
├─ eslint.config.js · .prettierrc · .prettierignore · .editorconfig · cspell.json · knip.json
├─ lefthook.yml · commitlint.config.mjs · .nvmrc (24)
├─ .gitignore · README.md · CLAUDE.md · CONTRIBUTING.md · CHANGELOG.md · LICENSE · SECURITY.md
├─ .github/
│  ├─ workflows/ci.yml · docs.yml · release.yml · codeql.yml
│  ├─ dependabot.yml · PULL_REQUEST_TEMPLATE.md · ISSUE_TEMPLATE/{bug_report,feature_request}.yml
├─ .claude/
│  ├─ launch.json (docs dev server :4200)
│  └─ skills/{tdd,create-wrapper,create-form-control,write-docs,verify,stage-review,track-roadmap,release,upgrade-deps}/SKILL.md
├─ .vscode/ (extensions.json, settings.json)
├─ docs/
│  ├─ PLAN.md        ← этот план (архитектура, правила, этапы)
│  ├─ ROADMAP.md     ← трекинг: все этапы, задачи, компоненты (чекбоксы)
│  ├─ adr/README.md, 0001-…md
│  └─ reviews/CHECKLIST.md, stage-00.md …   ← итоги ревью каждого этапа
├─ tools/
│  ├─ schematics/        dev-схематики репозитория: collection.json, naming.cjs, props.cjs, entry-point/, wrapper/, docs-page/
│  └─ check-props.mjs · check-catalog.mjs · release-notes.mjs · docs-previews.mjs · copy-schematic-assets.mjs
└─ projects/
   ├─ ngx-mui-material/          библиотека (@angular/build:library; entry points = exports)
   │  ├─ package.json · tsconfig.lib.json · tsconfig.spec.json
   │  ├─ src/                    core (lib/{providers,theme,attributes,children,forms,internal}/)
   │  ├─ material/src/<component>/<component>.ts + .spec.ts
   │  ├─ router/ testing/ lab/ x-data-grid/ x-date-pickers/ x-charts/ x-tree-view/ x-scheduler/ x-chat/
   │  ├─ schematics/             поставляемые схематики (ng-add), отдельная сборка tsc
   │  └─ test/setup.ts · contract.ts · forms-contract.ts · render.ts
   └─ docs/                      NG-DOC приложение
      ├─ src/app/{home,gallery,preview,catalog,shell}/ · src/i18n/
      ├─ src/app/pages/getting-started/… customization/… integration/forms/{ng-doc.page.ts,index.md,index.ru.md,demos/}
      ├─ src/app/pages/material/<section>/<component>/{ng-doc.page.ts,index.md,index.ru.md,demos/*.ts}
      ├─ src/app/pages/x/data-grid/… date-pickers/… charts/… tree-view/… scheduler/… chat/…
      ├─ public/previews/*.png
      └─ e2e/*.e2e.ts · playwright.config.ts
```

---

## 3. Стандарты и проверки

### 3.1 Prettier (как в interop)

- `.prettierrc`: `{ "printWidth": 100, "singleQuote": true, "overrides": [{ "files": "*.html", "options": { "parser": "angular" } }] }`.
- `.prettierignore`: `dist`, `coverage`, `.angular`, `node_modules`, `package-lock.json`, `ng-doc`, `.cache`, `projects/docs/public/previews`.

### 3.2 ESLint 10 (flat config, на базе `../angular-react-interop/eslint.config.js`)

- Базовые наборы:
  - `@eslint/js` recommended;
  - `typescript-eslint` `strict` + `stylistic`;
  - `angular-eslint` `tsRecommended` + `processInlineTemplates`;
  - для `*.html` — `templateRecommended` + `templateAccessibility`.
- Запрещённые импорты: `Input`, `Output`, `ViewChild`, `ViewChildren`, `ContentChild`, `ContentChildren`, `HostBinding`, `HostListener`, `NgZone` из `@angular/core`. `afterNextRender` в библиотеке не используется (монтирует interop).
- Правила Angular:
  - `@angular-eslint/prefer-on-push-component-change-detection: error`;
  - `prefer-signals: error`;
  - `no-output-native: error`;
  - `no-output-on-prefix: error`;
  - `prefer-output-readonly: error`;
  - `no-input-rename: off` (нужен alias для `aria-*`).
- Селекторы:
  - библиотека — элементы с префиксом `mui-` (kebab-case), атрибуты с префиксом `mui` (camelCase);
  - docs — `docs-`/`app-`;
  - в спеках правила селекторов выключены.
- Дополнительные плагины:
  - `eslint-plugin-react-hooks` recommended — для `*.tsx` и React-кода;
  - `@vitest/eslint-plugin` recommended — для спеков;
  - `eslint-plugin-jsdoc`: `jsdoc/require-jsdoc` для экспортов в `projects/ngx-mui-material/**` (публичный API без TSDoc не проходит).
- Границы entry points — patterns в `no-restricted-imports` (§1.2).

### 3.3 Прочие проверки

| Проверка                                     | Инструмент                                                                                     | Скрипт                               |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------ |
| Орфография EN+RU (код, md)                   | cspell + `@cspell/dict-ru_ru`                                                                  | `npm run spell`                      |
| Неиспользуемые файлы, экспорты и зависимости | knip                                                                                           | `npm run knip`                       |
| Типы (lib, spec, schematics, docs, tools)    | `tsc -b --noEmit`                                                                              | `npm run typecheck`                  |
| Корректность пакета                          | publint + `attw --profile esm-only`                                                            | `npm run check:package`              |
| Полнота props                                | `tools/check-props.mjs`                                                                        | `npm run check:props`                |
| DoD каталога                                 | `tools/check-catalog.mjs`                                                                      | `npm run check:catalog`              |
| Сообщения коммитов                           | commitlint (`@commitlint/config-conventional` + `scope-enum`)                                  | хук `commit-msg`, CI                 |
| Git-хуки                                     | lefthook: `pre-commit` — prettier, eslint и cspell на staged-файлах; `commit-msg` — commitlint | `npx lefthook install` (в `prepare`) |

Scopes коммитов (`scope-enum`): `repo, core, forms, material, lab, router, testing, ng-add, data-grid, date-pickers, charts, tree-view, scheduler, chat, docs, schematics, tools, ci, deps, release, adr` (`adr` — для `docs(adr): …`).

Примеры:

- `feat(material): add Button, IconButton and ButtonGroup`;
- `feat(ng-add): install peers and configure provideMui`;
- `fix(material): address stage 5 review`;
- `docs(adr): record children collection decision`.

### 3.4 `package.json` (корень) — скрипты

| Скрипт                    | Команда                                                                                                                                                                                                                            |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `start`                   | `ng serve docs`                                                                                                                                                                                                                    |
| `build`                   | `ng build ngx-mui-material && npm run build:schematics`                                                                                                                                                                            |
| `build:schematics`        | `tsc -p projects/ngx-mui-material/schematics/tsconfig.json && node tools/copy-schematic-assets.mjs`                                                                                                                                |
| `build:docs`              | `ng build docs` (EN + RU, см. спайк S6)                                                                                                                                                                                            |
| `test`                    | `ng test ngx-mui-material --watch=false && ng test docs --watch=false`                                                                                                                                                             |
| `test:watch`              | `ng test ngx-mui-material`                                                                                                                                                                                                         |
| `test:browser`            | `ng test ngx-mui-material --configuration=browser --watch=false`                                                                                                                                                                   |
| `test:coverage`           | `ng test ngx-mui-material --watch=false --coverage`                                                                                                                                                                                |
| `test:schematics`         | `vitest run --config vitest.schematics.config.mjs` (`tools/schematics` и `projects/ngx-mui-material/schematics`)                                                                                                                   |
| `test:ng-add`             | `node tools/ng-add-smoke.mjs` (pack → `ng new` во временной папке → `ng add <tgz> --defaults` → `ng build` → Playwright-проверка)                                                                                                  |
| `test:e2e`                | `playwright test -c projects/docs/e2e/playwright.config.ts`                                                                                                                                                                        |
| `lint` / `lint:fix`       | `eslint .` / `eslint . --fix`                                                                                                                                                                                                      |
| `format` / `format:check` | `prettier --write .` / `prettier --check .`                                                                                                                                                                                        |
| `typecheck`               | `tsc -b --noEmit`                                                                                                                                                                                                                  |
| `spell`                   | `cspell --no-progress "**/*.{ts,md,html,json}"`                                                                                                                                                                                    |
| `knip`                    | `knip`                                                                                                                                                                                                                             |
| `check:package`           | `publint dist/ngx-mui-material && attw --pack dist/ngx-mui-material --profile esm-only`                                                                                                                                            |
| `check:props`             | `node tools/check-props.mjs`                                                                                                                                                                                                       |
| `check:catalog`           | `node tools/check-catalog.mjs`                                                                                                                                                                                                     |
| `docs:previews`           | `node tools/docs-previews.mjs`                                                                                                                                                                                                     |
| `verify`                  | `format:check` → `lint` → `spell` → `typecheck` → `knip` → `test:schematics` → `test:coverage` → `test` → `test:browser` → `build` → `check:package` → `check:props` → `check:catalog` → `test:ng-add` → `build:docs` → `test:e2e` |
| `prepare`                 | `lefthook install`                                                                                                                                                                                                                 |

Прочие поля: `"engines": { "node": ">=24.15.0" }` (требование NG-DOC), `"packageManager": "npm@10.9.8"`; `.nvmrc` = `24`.

### 3.5 GitHub Actions

**`ci.yml`** — запуск на push в `main` и pull_request; `concurrency` отменяет предыдущий запуск. Во всех job-ах: `actions/checkout@v5`, `actions/setup-node@v5` (`node-version-file: .nvmrc`, `cache: npm`), `npm ci`.

| Job       | Шаги                                                                                                                                                                         |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `quality` | format:check, lint, spell, typecheck, knip, commitlint по диапазону коммитов PR                                                                                              |
| `unit`    | test:schematics, test:coverage (артефакт `coverage/lcov.info`), test                                                                                                         |
| `browser` | `npx playwright install --with-deps chromium`, test:browser                                                                                                                  |
| `build`   | build, check:package, check:props, check:catalog; артефакт `dist/ngx-mui-material`                                                                                           |
| `ng-add`  | после `build`: test:ng-add на артефакте                                                                                                                                      |
| `docs`    | build:docs, test:e2e; при падении — отчёт Playwright, иначе артефакт сайта                                                                                                   |
| `compat`  | matrix (`fail-fast: false`): Angular `22`/`latest` × React `19`/`latest` × MUI `9`/`latest` — `npm i --no-save` нужных версий, затем test и build (как compat-job в interop) |

**`docs.yml`** — запуск через `workflow_dispatch` и `workflow_call` из release:

1. build:docs;
2. `actions/upload-pages-artifact@v4`;
3. `actions/deploy-pages@v4` — GitHub Pages, `base href` `/ngx-mui-material/`, `404.html` = копия `index.html`, `.nojekyll`.

**`release.yml`** — запуск по tag `v*`:

1. проверка, что tag совпадает с версией пакета;
2. проверка секции в CHANGELOG (`tools/release-notes.mjs`);
3. verify;
4. `npm publish --provenance --access public` из `dist/ngx-mui-material` (`NPM_TOKEN`, `id-token: write`);
5. GitHub Release из CHANGELOG;
6. деплой docs.

**Прочее:**

- `codeql.yml` — JS/TS, еженедельно и на PR.
- `dependabot.yml` — npm еженедельно (группы `angular`, `react`, `mui`, `tooling`), github-actions ежемесячно.
- Branch protection на GitHub пользователь ставит вручную, шаги описаны в CONTRIBUTING.

---

## 4. Процесс разработки (для каждого этапа)

1. **Подготовка.** Перечитать `CLAUDE.md`, нужные ADR и раздел этапа в `docs/ROADMAP.md`. Перевести задачи этапа в `in progress` (скилл `track-roadmap`).
2. **TDD** (скилл `tdd`): список поведений → один падающий тест → запуск и проверка, что он падает по правильной причине → минимальный код до зелёного → рефакторинг → повтор.
   Один файл: `npx ng test ngx-mui-material --watch=false --include='**/button.spec.ts'`.
3. **Компоненты создаются только через Angular CLI:**
   - обёртки — `npx ng g ./tools/schematics:wrapper …`;
   - entry points — `npx ng g ./tools/schematics:entry-point …`;
   - страницы docs — `npx ng g ./tools/schematics:docs-page …`;
   - служебные Angular-компоненты docs — `npx ng g component …`, `npx ng g directive …`, `npx ng g service …`.

   Создавать файлы компонентов вручную запрещено; можно только править сгенерированное.

4. **Definition of Done обёртки (DoD-W)** — проверяется `check:catalog` и на ревью:
   - [ ] spec (контракт + специфичные поведения) зелёный;
   - [ ] обёртка готова, `check:props` без пропусков;
   - [ ] для контрола — `describeFormControlContract` зелёный и контрол добавлен в демо-форму страницы Forms;
   - [ ] TSDoc;
   - [ ] страница docs EN и RU;
   - [ ] демо по разделам MUI;
   - [ ] playground;
   - [ ] превью light и dark;
   - [ ] запись в каталоге со статусом;
   - [ ] строка в CHANGELOG _Unreleased_;
   - [ ] чекбоксы в ROADMAP.
5. **`npm run verify` зелёный.** Падения не пропускаем. Если гейт временно недоступен (например, docs ещё нет), это записывается в ROADMAP с причиной.
6. **Коммит этапа** (Conventional Commits, без запроса подтверждения): `feat(<scope>): …` / `chore(repo): …`. В конце сообщения — trailer `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
7. **Ревью** (скилл `stage-review`):
   - `/code-review high` на диапазон коммита этапа;
   - чеклист `docs/reviews/CHECKLIST.md`: SOLID/KISS/YAGNI/DRY, правила Angular и React, SSR-safety, a11y, тесты поведения (а не реализации), docs EN/RU, ROADMAP;
   - ручная проверка docs в браузере (`preview_start docs`): страница, демо, тёмная тема, RU.

   Находки — в `docs/reviews/stage-NN.md` в формате «что найдено → как исправлено / почему не исправлено».

8. **Коммит исправлений:** `fix(<scope>): address stage NN review` (или `refactor`/`docs`/`test` — по сути правок). Если находок нет — коммит `docs(repo): record stage NN review`, только с файлом ревью. В ROADMAP этап отмечается `done` с хешами обоих коммитов.
9. **Push — только после явного разрешения пользователя.** В конце каждого этапа спрашиваем, пушить ли.

Работа идёт локально в ветке `main` (репозиторий новый). GitHub-репозиторий `mokeev1995/ngx-mui-material` создаётся через `gh repo create` **только с разрешения** (этап 0, шаг 0.14).

---

## 5. Этапы

> Формат: каждый шаг — конкретная команда или действие; «Проверка» — что должно получиться. Номера ADR — в `docs/adr/`. Каждый этап завершается так: коммит этапа → ревью → коммит исправлений (§4, п. 6–8). Ниже это не повторяется.

### Этап 0 — Bootstrap репозитория, инструменты, документы процесса

Цель: пустой, но полностью настроенный workspace; все гейты зелёные; план и roadmap лежат в репозитории.

**0.1. Workspace.** Каталог пуст, выполнить:
`npx -y @angular/cli@22 new ngx-mui-material --directory=. --create-application=false --package-manager=npm --skip-git --strict`.
Проверка: в `angular.json` есть `"newProjectRoot": "projects"`, `projects` пустой.

**0.2.** `git init -b main`.

**0.3. Библиотека.** `npx ng generate library ngx-mui-material --prefix=mui`.
Проверка: builder `@angular/build:library`, есть `projects/ngx-mui-material/package.json`.
Удалить сгенерированный пример (`ngx-mui-material.ts`, `.spec.ts`), оставить `src/public-api.ts` с `export {};`.

**0.4. `projects/ngx-mui-material/package.json` — по образцу interop:**

- `name`, `version: 0.0.0`, `description`, `license: MIT`, `author`, `repository` (с `directory`), `keywords`, `sideEffects: false`;
- `peerDependencies`: `@angular/common|core >=22.0.0`, `react|react-dom >=19.0.0`, `ngx-react-interop ^1.0.0`, `@mui/material ^9.0.0`, `@emotion/react ^11.14.0`, `@emotion/styled ^11.14.0`, `@angular/forms >=22.0.0`. Остальные `@mui/*` добавляются по мере появления entry points;
- `peerDependenciesMeta`: optional для всех `@mui/*`, `@angular/forms`, `@angular/router`;
- `exports: { ".": "./src/public-api.ts" }`.

**0.5. Корневые зависимости** (версии — актуальные, с `^`):

- `npm i react react-dom ngx-react-interop @mui/material @emotion/react @emotion/styled @angular/forms @angular/router`;
- `npm i -D @types/react @types/react-dom jsdom @testing-library/dom @testing-library/react @vitest/coverage-v8 @vitest/browser-playwright playwright`.

**0.6. `tsconfig.json`** — как в interop:

- `strict`, `noImplicitOverride`, `noPropertyAccessFromIndexSignature`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, `noUncheckedIndexedAccess`, `jsx: react-jsx`, `isolatedModules`, `module: preserve`, `target: ES2022`, `skipLibCheck`;
- `angularCompilerOptions` — все `strict*`;
- `paths`: `"ngx-mui-material": [".../src/public-api.ts"]`, `"ngx-mui-material/*": [".../*/src/public-api.ts"]`;
- `references` на все tsconfig.

**0.7. Тест-таргет** `@angular/build:unit-test` в `angular.json`:

- `include: ['**/*.spec.ts', '**/*.spec.tsx']`, `exclude: ['**/*.browser.spec.ts', 'projects/ngx-mui-material/schematics/**']`;
- `setupFiles: ['projects/ngx-mui-material/test/setup.ts']` — выставляет `IS_REACT_ACT_ENVIRONMENT = true`;
- coverage: include/exclude (`**/public-api.ts`, `test/**`, `schematics/**`), thresholds 90/90/90/90, reporters `text-summary`, `html`, `lcov`;
- конфигурация `browser`: `browsers: ['chromium']`, `include: ['**/*.browser.spec.ts']`.

Первый цикл red → green — `projects/ngx-mui-material/test/entry-points.spec.ts`: каждый ключ `exports` библиотеки резолвится и экспортирует хотя бы один символ. Пока есть только `.` с пустым `public-api.ts`, тест падает. Чтобы он позеленел, core экспортирует `VERSION` (как `VERSION` в Angular Material).

**0.8. ESLint.** `npx ng add angular-eslint@22 --skip-confirmation`, затем заменить `eslint.config.js` правилами §3.2. Дополнительно: `npm i -D eslint-plugin-react-hooks @vitest/eslint-plugin eslint-plugin-jsdoc`.

**0.9. Prettier и EditorConfig.** `npm i -D prettier`, файлы по §3.1, `.editorconfig` из interop.

**0.10. Прочие инструменты:** `npm i -D cspell @cspell/dict-ru_ru knip lefthook @commitlint/cli @commitlint/config-conventional publint @arethetypeswrong/cli`.

- `cspell.json`: языки `en,ru`; словари `typescript, node, npm, html, css, ru_ru`; `words` — `mui, zoneless, ngdoc, …`;
- `knip.json` с workspaces lib, docs, tools;
- `lefthook.yml`;
- `commitlint.config.mjs` со `scope-enum`.

**0.11. `.gitignore`** — шаблон interop плюс `/ng-doc`, `/.cache/ng-doc`, `/projects/docs/e2e/.results`, `/playwright-report`, `/test-results`, `/.tmp`.

**0.12. Документы.** Языки: README, CLAUDE, CONTRIBUTING, CHANGELOG, ADR и скиллы — английский; `docs/PLAN.md`, `docs/ROADMAP.md`, `docs/reviews/*` — русский (как в interop).

- `README.md`: что это, статус «в разработке», требования, ссылки на PLAN/ROADMAP. Quick start появится на этапе 5, `ng add` — на этапе 6;
- `CLAUDE.md` — по §7;
- `CONTRIBUTING.md`: setup, TDD, verify, коммиты, ревью, branch protection;
- `CHANGELOG.md` — Keep a Changelog, секция _Unreleased_;
- `LICENSE` — MIT, автор как в interop;
- `SECURITY.md`;
- `docs/PLAN.md` — этот план;
- `docs/ROADMAP.md` — по §6;
- `docs/adr/README.md` и `docs/adr/0001-architecture-on-ngx-react-interop.md` (слои, entry points, peers);
- `docs/reviews/CHECKLIST.md`.

**0.13. Окружение для агентов и IDE:**

- скиллы `.claude/skills/*` — по §8;
- `.claude/launch.json` — пока пустой, docs появятся на этапе 4;
- `.vscode/extensions.json`: `angular.ng-template`, `dbaeumer.vscode-eslint`, `esbenp.prettier-vscode`, `streetsidesoftware.code-spell-checker`.

**0.14. CI:**

- `.github/workflows/ci.yml` с job-ами `quality`, `unit`, `build` (остальные job-ы добавляются на этапах 3, 4, 6);
- `dependabot.yml`, `codeql.yml`;
- шаблоны PR и issue.

**Спросить пользователя**, создавать ли репозиторий: `gh repo create mokeev1995/ngx-mui-material --public --source=. --remote=origin` (без push).

**0.15.** `npm run verify` в текущем составе гейтов — зелёный.

Коммит: `chore(repo): bootstrap workspace, tooling, CI and project docs`.

### Этап 1 — Спайки и архитектурные решения (ADR)

Цель — снять риски до массовой разработки.

Код спайков временный:

- живёт в `spikes/` (на время этапа `spikes/` добавлен в `.gitignore`);
- не коммитится;
- удаляется в конце этапа.

В репозиторий попадают только ADR и найденные факты в CLAUDE.md.

| Спайк | Вопрос                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Как проверить                                                                                                 | Результат                                                                                                             |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| S1    | Как TS compiler API выделяет собственные props MUI (без DOM-атрибутов из `@types/react`) для `ButtonProps`, `TextFieldProps`, `DataGridProps`, `DatePickerProps`, `BarChartProps`                                                                                                                                                                                                                                                                                                                                             | скрипт: `checker.getPropertiesOfType`, фильтр по `declaration.getSourceFile().fileName`, содержащему `/@mui/` | ADR 0007 «Prop coverage» + алгоритм для `naming.cjs`/`check-props`                                                    |
| S2    | Всплывает ли нативный `(click)` с React-элемента в портале на хост. Работает ли `MuiDomAttributes`: `[attr.id]: 'null'` на host-директиве снимает статический `id`, prop доходит до React. Нет ли двойного вызова, если output назван нативным именем                                                                                                                                                                                                                                                                         | jsdom + chromium тест на временной обёртке Button                                                             | ADR 0002 «Naming of inputs, outputs and DOM attributes»                                                               |
| S3    | Сбор детей родителем (§1.5) для `Tabs`/`Tab` и `FormControlLabel`/`Checkbox`: клонирование MUI работает, `value` обновляется, слоты детей рендерятся через `AngularTemplate`, `@for` над `<mui-tab>` добавляет и удаляет вкладки                                                                                                                                                                                                                                                                                              | временные обёртки                                                                                             | ADR 0004 «Children-inspecting components»                                                                             |
| S4    | Формы, вариант A (§1.6). На одном компоненте `MuiFormControlBinding` (host-директива, `ngControl.valueAccessor = this`) и `FormValueControl`: работают `[formField]`, `formControlName`, `formControl`, `ngModel`. Нет цикла DI. Статус контрола реактивен в zoneless (`control.events`). `writeValue` не эмитит обратно. `submitted` берётся из `FormGroupDirective`. Сверить точный контракт `FormValueControl`/`FormCheckboxControl` в Angular 22. Плюс собранный ребёнок (`mui-checkbox` внутри `mui-form-control-label`) | временная обёртка TextField + Checkbox                                                                        | ADR 0005 «Form controls» (вариант A или запасной путь)                                                                |
| S5    | NG-DOC 22 + interop + MUI: демо рендерит обёртку, playground видит signal inputs, `ng build` пререндерит страницу с `provideReactInteropServer()`, стили Emotion на месте, при takeover нет FOUC                                                                                                                                                                                                                                                                                                                              | временное приложение `ng g application spike-docs` + `ng add @ng-doc/add`                                     | ADR 0003 «Docs platform» + ADR 0006 «SSR and prerendering»                                                            |
| S6    | i18n в NG-DOC: `onlyForTags` или две сборки с `fileReplacements`; общий набор демо; переключатель языка; `NG_DOC_TEXTS_RU`; поиск с русским стеммером                                                                                                                                                                                                                                                                                                                                                                         | на spike-docs                                                                                                 | ADR 0008 «Docs localization»                                                                                          |
| S7    | Композиция Charts: можно ли вкладывать `<mui-bar-plot>` внутрь `<mui-chart-container>`. Риск — SVG-контекст: HTML-элементы хоста внутри `<svg>` не рендерятся                                                                                                                                                                                                                                                                                                                                                                 | временные обёртки ChartContainer + BarPlot в chromium                                                         | ADR 0009 «Charts composition»; запасной путь — композиция данными (`[plots]`), рендер одной обёрткой на React-стороне |
| S8    | DataGrid в jsdom и chromium: что работает с `autoHeight`/`disableVirtualization`, какие тесты обязаны быть `*.browser.spec.ts`; `apiRef` как `{ current: null }` из Angular                                                                                                                                                                                                                                                                                                                                                   | временная обёртка DataGrid                                                                                    | ADR 0010 «Data Grid integration» (apiRef, шаблоны ячеек, тестирование)                                                |
| S9    | Таблицы и списки с обёртками `display: contents`: раскладка таблицы корректна, a11y-дерево (role table/row/cell, list/listitem) не ломается (axe, Chromium accessibility snapshot)                                                                                                                                                                                                                                                                                                                                            | Table/TableRow, List/ListItem в chromium                                                                      | дополнение ADR 0004                                                                                                   |
| S10   | `ng add` из локального tarball в свежем `ng new` (Angular 22, standalone, zoneless). `addRootProvider` корректно правит `app.config.ts`. Сборка схематиков через `tsc` (CommonJS) рядом с APF-пакетом. `ng add` ставит optional peers                                                                                                                                                                                                                                                                                         | минимальный `ng-add` в `spikes/`                                                                              | ADR 0011 «ng add»                                                                                                     |

Шаги:

- **1.1.** Для каждого спайка завести `spikes/<id>/README.md`: вопрос, гипотеза, результат.
- **1.2.** Написать ADR 0002–0011 (статус _Accepted_, либо _Superseded_ с запасным путём). Если решение отличается от умолчаний, обновить разделы 1.3–1.10 в `docs/PLAN.md`.
- **1.3.** Перенести найденные подводные камни в CLAUDE.md (раздел _Pitfalls_).
- **1.4.** Удалить `spikes/` и временные проекты из `angular.json`.

Коммит: `docs(adr): record architecture decisions from spikes S1–S10`.

### Этап 2 — Core entry point `ngx-mui-material` (включая примитивы форм)

TDD-список поведений (каждое — отдельный тест):

**Провайдеры и тема**

- `provideMui()` без фич: обёртки работают, interop root создан.
- `withMuiTheme(theme)`: MUI-элемент использует цвета темы.
- `withMuiTheme(() => signalTheme())`: смена сигнала перерисовывает без remount.
- Порядок провайдеров фиксирован и не зависит от порядка аргументов.
- `withCssBaseline()` добавляет глобальные стили.
- `withStyledEngine({ injectFirst })`: стили Emotion вставляются первыми, `nonce` = `CSP_NONCE`.
- `provideMuiScope(withMuiTheme(dark))` на маршруте меняет тему только внутри маршрута.
- `injectMuiTheme()` возвращает актуальную тему.
- `muiMediaQuery('(min-width:600px)')` реагирует на `matchMedia`, на сервере возвращает `false`, слушатель снимается при destroy.
- `muiMediaQuery((t) => t.breakpoints.up('md'))` работает с функцией от темы.
- `injectColorScheme()` переключает режим.

**Атрибуты и дети**

- `MuiProps` (`[muiProps]`) добавляет props. Порядок слияния: обёртка → директивы → `muiProps`.
- `MuiDomAttributes`: `id`, `aria-*`, `title`, `tabindex`, `role`, `data-testid` уходят в props и снимаются с хоста.
- `ɵinjectChildCollector` / `ɵcollectableChild` — по ADR 0004.
- `ɵoutputValue` — хелперы `map` для `outputs`: `(_e, v) => v`, `(e) => e.target.value`.

**Формы** (§1.6, по ADR 0005)

- `MuiFormControlBinding`: `writeValue`, `registerOnChange`/`registerOnTouched`, `setDisabledState`, отсутствие обратного emit при `writeValue`, сигналы статуса из `control.events`, `submitted`, работа без `NgControl` (директива ничего не делает).
- `provideMuiValueHost` с ключом `value` и `checked`.
- `injectMuiFieldState`:
  - приоритет явных `error`/`helperText`;
  - Signal Forms `errors` с `message`;
  - Reactive-ошибки через `withMuiFormErrors.messages`;
  - каждое значение `showWhen`;
  - `pending`, `readonly`, `required`;
  - `aria-invalid` и `aria-required`.
- `withMuiFormErrors`: значения по умолчанию, переопределение, функция-сообщение с параметрами ошибки.

Шаги:

- **2.1.** Создать каталоги `src/lib/{providers,theme,attributes,children,forms,internal}`. Файлы — через `npx ng g directive`/`npx ng g class --project=ngx-mui-material --path=…`. Флаг `--skip-tests` не используем: spec создаётся первым и сразу делается red.
- **2.2.** Entry point `ngx-mui-material/testing`: `provideMuiTesting()` — тема с `transitions.create: () => 'none'` и `components.MuiButtonBase.defaultProps.disableRipple = true`, плюс тесты. Создаётся ручными шагами; их последовательность записать в `tools/schematics/entry-point/README.md` — затем её повторит схематик `entry-point`.
- **2.3.** Тестовая инфраструктура:
  - `test/contract.ts` — `describeWrapperContract`;
  - `test/forms-contract.ts` — `describeFormControlContract` (§1.6, 9 сценариев);
  - `test/render.ts` — `renderWrapper(template, { imports, providers })` → `{ fixture, root, host }` (внутри `TestBed.configureTestingModule` + `provideMui` + `provideMuiTesting` + `await flush()`).

  Хелперы сами тестируются на временных обёртках.

- **2.4.** TSDoc на всём публичном; `CHANGELOG` → _Unreleased: Added_.

Коммит: `feat(core): provideMui, theme, DOM attributes, form control binding and test utilities`.

### Этап 3 — Dev-схематики и проверочные скрипты

**3.1. Коллекция.** `tools/schematics/collection.json` — JS + JSDoc + `// @ts-check`, без шага сборки. Регистрация в `angular.json`: `"cli": { "schematicCollections": ["./tools/schematics", "@schematics/angular"] }`. Если CLI не резолвит относительный путь, использовать явную форму `npx ng g ./tools/schematics/collection.json:wrapper`. Выбранную форму записать в CLAUDE.md.

**3.2. `naming.cjs`** — правила §1.4 как чистые функции: `toOutputName(prop, ownProps)`, `toModel(…)`, `NATIVE_EVENTS`, `RENAMES`. Каждая строка и каждый пример таблицы §1.4 — отдельный unit-тест.

**3.3. `props.cjs`** — алгоритм S1: `listOwnProps(importPath, propsTypeName)` → `{ name, kind: 'input'|'output'|'model'|'node'|'render', type }[]`. Тесты на `ButtonProps`, `SliderProps`, `DialogProps`.

**3.4. Схематик `entry-point --name=x-charts --peer=@mui/x-charts`** создаёт и правит:

- `projects/ngx-mui-material/<name>/src/public-api.ts`;
- ключ в `exports` библиотеки;
- peer + optional в `package.json` библиотеки;
- scope API в `projects/docs/.../ng-doc.api.ts`;
- правило границ в `eslint.config.js` (маркер `// <entry-points>`).

devDependency в корне схематик не ставит: команду `npm i` он печатает, выполняет её человек. Тест `entry-points.spec.ts` подхватывает новый entry point автоматически.

**3.5. Схематик `wrapper`**, флаги: `--entry=material --name=button --react=Button --from=@mui/material/Button --props=ButtonProps [--content] [--form-control=value|checked] [--collector|--collected-by=tabs] [--spec-only]`.

- С `--spec-only` создаёт только `<name>.spec.ts`: контракт, для `--form-control` — ещё `describeFormControlContract`, плюс TODO-список специфичных поведений. Результат — red.
- Без флага создаёт `<name>.ts`: inputs/outputs/model по `props.cjs` + `naming.cjs`; для `--form-control` — `hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding]`, `provideMuiValueHost`, поля контракта Signal Forms и `injectMuiFieldState`. Добавляет экспорт в `public-api.ts`, переводит запись каталога docs из `planned` в `in-progress`.

Тесты схематика — snapshot сгенерированных файлов для Button, Slider и TextField (контрол).

**3.6. Схематик `docs-page --entry=material --section=inputs --name=button --mui-url=…`** создаёт `ng-doc.page.ts`, `index.md`, `index.ru.md`, `demos/<name>-basic.ts` (через `@schematics/angular:component` с `--flat --skip-tests`) и конфиг playground.

**3.7. `tools/check-props.mjs`.** Для каждой обёртки из `public-api.ts` всех entry points сравнивает объявленные поля с `listOwnProps`. Анализ статический, через TS compiler API: поля класса, инициализированные `input(` / `input.required(` / `model(` / `output(`, их alias-ы и теги `@muiExclude`. Печатает таблицу пропусков и завершается с exit 1, если они есть. Пишет отчёт `dist/reports/api-coverage.md`.

**3.8. `tools/check-catalog.mjs`** проверяет:

- DoD-W по каталогу (§4, п. 4);
- каждая запись каталога есть в `docs/ROADMAP.md` (по `id`), статусы согласованы (`stable` ⇔ строка ROADMAP отмечена);
- каждая запись с `formControl: true` используется в главном демо Forms — начиная с этапа 24, до этого проверка выключена флагом с записью в ROADMAP.

**3.9. CI:** в job `unit` добавить `test:schematics`, в job `build` — `check:props` и `check:catalog`.

Коммит: `feat(schematics): wrapper, entry-point and docs-page generators with API coverage checks`.

### Этап 4 — Фундамент документации (NG-DOC)

**4.1. Приложение.** `npx ng generate application docs --prefix=docs --style=scss --routing --ssr`, затем `npx ng add @ng-doc/add --project=docs --engine=vite`.
Проверка: builders `@ng-doc/builder:vite-application`/`vite-dev-server`, `vite.config.mjs`, paths `@ng-doc/generated`, записи в `.gitignore`.

**4.2. SSR и языки.** Применить решения S5 (SSR/prerender) и S6 (i18n): сборки EN и RU, `provideNgDocTexts`, переключатель языка (компонент `docs-language-switch` через `ng g component`).

**4.3. Shell:**

- `ng-doc-root` с навбаром: лого, поиск, GitHub, язык, тема;
- синхронизация `NgDocThemeService` → `withMuiTheme` (с тестом);
- футер: лицензия, версия, ссылки.

**4.4. Каталог.** `catalog.ts` со **всеми** записями из ROADMAP в статусе `planned` (у контролов `formControl: true`) и тест: `id` уникальны, маршруты валидны.

**4.5. Лендинг и галерея.**

- Лендинг `/` — `ng g component home`.
- Галерея `/components` — `ng g component gallery`: группировка по секциям, карточки, фильтр.

Пока обёрток нет, галерея собрана на обычном HTML/SCSS. Её переписывание на наши обёртки — задачи в ROADMAP: этап 13 (Card) и этап 7 (TextField).

**4.6. Превью.**

- Маршрут `/preview/:id` — изолированный рендер hero-демо из реестра `preview-registry.ts`.
- `tools/docs-previews.mjs` — Playwright, viewport 480×300, `deviceScaleFactor: 2`, light и dark.
- Для записей в статусе `planned` — общая заглушка `planned-light.png` / `planned-dark.png`.

**4.7. Гайды-скелеты EN+RU:**

- Getting started: Installation, Usage, Supported platforms.
- Customization: Theming, Dark mode, `sx` and `className`, Styled engine and CSP, Icons.
- Integration: Events and two-way binding, Forms, Content and slots, Passing any prop, Router links, Server rendering, Testing.
- FAQ, Roadmap, Changelog.

Сейчас пишется только то, что уже есть в core (этап 2). Остальные гайды — заглушки «coming in stage N»; каждая заглушка — задача в ROADMAP.

**4.8. Категории навигации:** Getting started, Customization, Integration, Material UI (Inputs, Data display, Feedback, Surfaces, Navigation, Layout, Lab, Utils), MUI X (Data Grid, Date and Time Pickers, Charts, Tree View, Scheduler, Chat), API.

**4.9. E2E** — `projects/docs/e2e/playwright.config.ts`, webServer — статический сервер на собранном `dist/docs/browser`:

- `pages.e2e.ts` — по каталогу: страница отвечает 200, нет `console.error`, видно хотя бы одно демо или плашка `planned`;
- `a11y.e2e.ts` — axe без critical/serious;
- `i18n.e2e.ts` — переключение языка сохраняет путь;
- `search.e2e.ts`.

**4.10. Запуск и CI:**

- `.claude/launch.json`: `docs` → `npx ng serve docs`, порт 4200;
- CI: job `docs`;
- `docs.yml`: деплой вручную и из release.

Коммит: `feat(docs): NG-DOC site with landing, components gallery, previews, i18n and e2e`.

### Этапы 5–17 — Material UI (этап 6 — `ng add`)

**Общий рецепт для каждого компонента этапа** (скилл `create-wrapper`, для контролов дополнительно `create-form-control`):

1. Открыть страницу MUI (URL в ROADMAP), выписать в ROADMAP список разделов-демо компонента.
2. Аудит children (§1.5): `grep -n "Children\|cloneElement" node_modules/@mui/material/<Comp>/<Comp>.js`. Результат — в колонку _Children_: `context` / `collect` / `data` / `—`.
3. `npx ng g ./tools/schematics:wrapper … --spec-only` (для контрола — с `--form-control=value|checked`). Дописать в spec специфичные поведения из списка ниже. Запустить `npx ng test … --include` → **red**.
4. `npx ng g ./tools/schematics:wrapper …` без `--spec-only` (spec не перезаписывается) → green по контракту. Специфичные поведения реализовать по одному: red → green → refactor.
5. `npm run check:props` — без пропусков.
6. `npx ng g ./tools/schematics:docs-page …` → демо (по одному на раздел MUI) → тексты EN и RU → playground → `npm run docs:previews -- --id=<id>`.
7. Для контрола: добавить его в соответствующие разделы страницы Forms (задача в ROADMAP этапа 24).
8. Каталог → `status: stable` (или `experimental`); обновить ROADMAP и CHANGELOG.

**Этап 5 — Inputs: кнопки.**

Компоненты: `Button`, `IconButton`, `ButtonGroup`, `Fab`, `ToggleButton`, `ToggleButtonGroup`, `ButtonBase` (база для кастомных кнопок).

Специфика:

- **Button:** `loading`, `loadingPosition`; `startIcon`/`endIcon` через `reactSlot`; `href` → `<a>`; `component` — пока через `muiProps`, интеграция с роутером на этапе 18; демо File upload (`component="label"` + скрытый input).
- **IconButton:** обязательный `aria-label` — в демо и в тесте a11y.
- **ButtonGroup:** контекст передаёт `variant`/`size` вложенным `mui-button` (тест).
- **ToggleButtonGroup:** `value = model()` (R2), `exclusive`; дети — `collect` или `context` по итогам аудита; это **контрол** (`--form-control=value`).

Дополнительно: README quick start (ручная установка), гайды Usage и Events and two-way binding.

Коммит: `feat(material): add Button, IconButton, ButtonGroup, Fab and ToggleButton wrappers`.

**Этап 6 — `ng add` (`projects/ngx-mui-material/schematics`, §1.10).**

TDD-список (`SchematicTestRunner`; тестовое дерево создаётся `runExternalSchematic('@schematics/angular', 'workspace' | 'application', { standalone: true })`):

- ошибка на не-standalone приложении;
- ошибка при Angular < 22;
- `project` по умолчанию и явно заданный;
- `dependencies` и `devDependencies` (`@types/react`, `@types/react-dom`) с версиями из `versions.ts`;
- `NodePackageInstallTask` запланирован;
- в `app.config.ts` есть `provideMui(...)` с выбранными фичами и импортами;
- `mui-theme.ts` для `light` / `dark` / `system`;
- шрифт для `fontsource` / `google-fonts` / `none`;
- `icons`, `formErrors`, `strictMode`;
- повторный запуск ничего не дублирует;
- опция `packages` пока принимает только пустой список — каждый X-пакет добавляется на своём этапе.

Шаги:

- **6.1.** `projects/ngx-mui-material/schematics/{collection.json, ng-add/index.ts, ng-add/schema.json, ng-add/versions.ts (генерируется), utils/}`, `tsconfig.json`.
- **6.2.** Скрипты `build:schematics` и `tools/copy-schematic-assets.mjs`; поля `schematics` и `ng-add` в `package.json` библиотеки. `publint` должен видеть `schematics/collection.json` в `dist`.
- **6.3.** `tools/ng-add-smoke.mjs`:
  1. `npm pack` из `dist/ngx-mui-material` в `.tmp/`;
  2. `npx -y @angular/cli@22 new smoke --defaults --skip-git --directory=.tmp/smoke`;
  3. `npx ng add ../ngx-mui-material-*.tgz --defaults --skip-confirmation`;
  4. вставить `<mui-button variant="contained">Smoke</mui-button>` в `app.html` и `MuiButton` в imports;
  5. `ng build`;
  6. запустить статический сервер и проверить Playwright-ом, что `.MuiButton-root` виден и тема применена.
- **6.4.** CI job `ng-add`; скрипт `test:ng-add` в verify.
- **6.5.** Гайд Installation: `ng add` как основной способ, ручная установка как альтернатива. README quick start переводится на `ng add`.

Коммит: `feat(ng-add): ng add schematic that installs peers and configures provideMui`.

**Этап 7 — Inputs: текстовые поля и обвязка форм.**

Компоненты: `FormControl`, `FormLabel`, `FormHelperText`, `InputLabel`, `InputAdornment`, `InputBase`, `Input`, `FilledInput`, `OutlinedInput`, `TextField`, `TextareaAutosize`, `NumberField` — если экспортируется в установленной версии `@mui/material`, иначе в ROADMAP → _N/A_.

Контролы: TextField, InputBase, Input, FilledInput, OutlinedInput, TextareaAutosize, NumberField.

Специфика:

- TextField — эталонный контрол: все 9 сценариев `describeFormControlContract`.
- Индикатор `pending` в end adornment.
- `required` даёт звёздочку через `InputLabel`.
- `FormControl` передаёт `error`/`required`/`disabled` вложенным `InputLabel`/`FormHelperText` через контекст (тест).
- `select`-режим: опции через `<mui-menu-item>` появятся на этапе 9; до этого демо скрыто, задача в ROADMAP.
- `multiline`, `slotProps.input` (adornments через шаблоны).
- Тест «быстрый ввод 20 символов не теряется».

Гайд Forms v1: разделы 1–7 из §1.6 на текстовых полях.

Коммит: `feat(material): add TextField and input wrappers as form controls`.

**Этап 8 — Inputs: выбор.**

Компоненты: `Checkbox`, `Radio`, `RadioGroup`, `Switch`, `FormControlLabel`, `FormGroup`, `Slider`, `Rating`.

Контролы: Checkbox и Switch (`checked`), RadioGroup, Slider, Rating.

Специфика:

- **Checkbox/Switch:** `FormCheckboxControl` (`[(checked)]`), `indeterminate`.
- **FormControlLabel:** собирает ребёнка через `collect` (prop `control`, S3); `formControlName` на вложенном контроле (тест).
- **RadioGroup:** контекст для вложенных `mui-radio` внутри `mui-form-control-label` (тест с вложенностью в `@for`).
- **FormGroup:** группа чекбоксов + валидатор «минимум один» — демо и тест на `FormGroup` Reactive Forms.
- **Slider:** range-значения; `valueLabelFormat` через `reactSlotParams`; `touch` по `onChangeCommitted`; `*.browser.spec.ts` на drag.
- **Rating:** `precision`, `(changeActive)`.

Коммит: `feat(material): add Checkbox, Radio, Switch, Slider and Rating wrappers`.

**Этап 9 — Inputs: Select и Autocomplete.**

Компоненты: `MenuItem` (общий с Menu), `Select`, `NativeSelect`, `Autocomplete` (+ реэкспорт `createFilterOptions`), рецепт `Transfer List` — страница-демо из List + Checkbox + Button. Как и у MUI, Transfer List — не отдельная обёртка, а пример своего контрола с `MuiFormControlBinding`.

Контролы: Select, NativeSelect, Autocomplete.

Специфика:

- **Select:** инспектирует children (аудит → `collect`), `multiple`, `renderValue` через шаблон.
- **Autocomplete:**
  - `options` — данными; `renderOption` с `AngularTemplate` (паттерн из showcase interop); `renderInput` по умолчанию — TextField;
  - `freeSolo`; `multiple` + `renderTags`/chips;
  - асинхронная загрузка — демо с `resource()`;
  - `(inputChange)`;
  - `touch` по blur внутреннего input.

Вернуть демо `select` у TextField.

Коммит: `feat(material): add Select, MenuItem and Autocomplete wrappers`.

**Этап 10 — Data display I.**

Компоненты: `Avatar`, `AvatarGroup`, `Badge`, `Chip`, `Divider`, `Typography`, `Tooltip`, `Icon`, `SvgIcon`, `MuiIcon`.

`MuiIcon` — `<mui-icon [icon]="DeleteIcon" />`: принимает любой компонент из `@mui/icons-material`, tree-shakable. `@mui/icons-material` — devDependency для docs, не peer.

Специфика:

- **AvatarGroup:** инспектирует children (`max`) → `collect`.
- **Chip:** `(delete)` (R4), `clickable`, слоты `avatar`/`icon`.
- **Tooltip:** ребёнок должен быть элементом с ref, поэтому контент оборачивается (ADR 0008 interop: `display: contents` не измеряется); `*.browser.spec.ts` на позиционирование.
- **Typography:** `variant`, `component`, `gutterBottom`.

Дополнительно: гайд Icons и галерея иконок — страница Material Icons с поиском по `@mui/icons-material`, иконки грузятся ленивыми чанками.

Коммит: `feat(material): add Avatar, Badge, Chip, Divider, Typography, Tooltip and icon wrappers`.

**Этап 11 — Data display II.**

Компоненты: `List`, `ListItem`, `ListItemButton`, `ListItemIcon`, `ListItemAvatar`, `ListItemText`, `ListSubheader`, `Table`, `TableContainer`, `TableHead`, `TableBody`, `TableFooter`, `TableRow`, `TableCell`, `TablePagination`, `TableSortLabel`.

Специфика:

- **List:** `dense` передаётся через контекст.
- **Table:**
  - применить вывод S9 (a11y);
  - демо Sorting & selecting и Collapsible rows;
  - раздел MUI «Virtualized table» (`react-virtuoso`) не переносим (YAGNI) — вместо него ссылка на Data Grid для больших объёмов данных.
- **TablePagination:** `[(page)]`, `[(rowsPerPage)]`.

Коммит: `feat(material): add List and Table wrappers`.

**Этап 12 — Feedback.**

Компоненты: `Alert`, `AlertTitle`, `Backdrop`, `Dialog`, `DialogTitle`, `DialogContent`, `DialogContentText`, `DialogActions`, `CircularProgress`, `LinearProgress`, `Skeleton`, `Snackbar`, `SnackbarContent`.

Специфика:

- **Dialog:**
  - портал в body;
  - `(closed)` с `reason`;
  - `fullScreen` + `muiMediaQuery`;
  - вложенные обёртки видят тему (тест);
  - демо «форма в диалоге» с Reactive Forms.
- **Snackbar:** `autoHideDuration`, `(closed)`, очередь сообщений (демо).
- **Alert:** слот `action`.

Коммит: `feat(material): add Alert, Dialog, Progress, Skeleton and Snackbar wrappers`.

**Этап 13 — Surfaces.**

Компоненты: `Accordion`, `AccordionSummary`, `AccordionDetails`, `AccordionActions`, `AppBar`, `Toolbar`, `Card`, `CardHeader`, `CardMedia`, `CardContent`, `CardActions`, `CardActionArea`, `Paper`.

Специфика:

- **Accordion:** первый child — summary, поэтому `collect` (ADR 0004); `[(expanded)]`; контролируемый режим «открыт только один» (демо).
- **AppBar:** демо с Drawer появится на этапе 14 (задача в ROADMAP).

Дополнительно: переписать карточки галереи docs на `mui-card` (задача из 4.5).

Коммит: `feat(material): add Accordion, AppBar, Card and Paper wrappers`.

**Этап 14 — Navigation I.**

Компоненты: `BottomNavigation`, `BottomNavigationAction`, `Breadcrumbs`, `Link`, `Pagination`, `PaginationItem`, `Drawer`, `SwipeableDrawer`.

Специфика:

- **BottomNavigation и Breadcrumbs:** инспектируют children → `collect`.
- **Pagination:** `[(page)]`, `renderItem` через шаблон.
- **Drawer:** варианты `temporary`/`persistent`/`permanent`, `(closed)`, демо «Responsive drawer» с AppBar.
- **SwipeableDrawer:** `*.browser.spec.ts`.

Коммит: `feat(material): add BottomNavigation, Breadcrumbs, Link, Pagination and Drawer wrappers`.

**Этап 15 — Navigation II.**

Компоненты: `Menu`, `MenuList`, `Menubar` (если экспортируется, иначе _N/A_), `Tabs`, `Tab`, `TabScrollButton`, `Stepper`, `Step`, `StepLabel`, `StepButton`, `StepContent`, `StepConnector`, `StepIcon`, `MobileStepper`, `SpeedDial`, `SpeedDialAction`, `SpeedDialIcon`.

Специфика:

- **Menu:**
  - `anchorEl` — Angular `ElementRef` или `HTMLElement` (хелпер принимает оба);
  - `(closed)`;
  - клавиатурная навигация (аудит MenuList).
- **Tabs:** `collect` (по итогам S3); `[(value)]`; scrollable и vertical; демо со связкой вкладок и панелей.
- **Stepper:**
  - `collect` (нужны индексы);
  - linear и non-linear;
  - vertical со StepContent;
  - демо «многошаговая форма» с валидацией шага перед переходом.
- **SpeedDial:** `collect`.

Коммит: `feat(material): add Menu, Tabs, Stepper and SpeedDial wrappers`.

**Этап 16 — Layout.**

Компоненты: `Box`, `Container`, `Grid` (Grid v2 из `@mui/material/Grid`), `Stack`, `ImageList`, `ImageListItem`, `ImageListItemBar`.

Специфика:

- `component`, `sx`;
- responsive props объектами (`{ xs: 12, md: 6 }`);
- слот `divider` у Stack.

Коммит: `feat(material): add Box, Container, Grid, Stack and ImageList wrappers`.

**Этап 17 — Utils.**

Компоненты:

- `ClickAwayListener` — ребёнок должен быть элементом, поэтому контент оборачивается;
- `CssBaseline`/`ScopedCssBaseline` — обёртки + `withCssBaseline`;
- `GlobalStyles`, `Modal`, `NoSsr`, `Popover`, `Popper`, `Portal`;
- transitions `Collapse`, `Fade`, `Grow`, `Slide`, `Zoom`.

Prop `in` у transitions: поле `readonly in = input<boolean>()` в TS допустимо. Первым тестом проверить, что шаблон `[in]="shown()"` компилируется. Если нет — `input(…, { alias: 'muiIn' })` и тег `@muiExclude` с причиной.

Страницы docs для `muiMediaQuery` (аналог useMediaQuery) и `injectColorScheme`.

Специфика:

- **Popper/Popover:** `anchorEl` как у Menu; `*.browser.spec.ts`.
- **Transitions:** ребёнку нужен ref, поэтому контент оборачивается в `div` (документируется).

Коммит: `feat(material): add utility and transition wrappers`.

### Этап 18 — Интеграция с Angular Router (`ngx-mui-material/router`)

Директива `MuiRouterLink`, selector `[muiRouterLink]`. Применяется на `mui-button`, `mui-link`, `mui-list-item-button`, `mui-menu-item`, `mui-tab`, `mui-bottom-navigation-action`, `mui-fab`, `mui-icon-button`, `mui-card-action-area`, `mui-pagination-item`.

Что делает:

- через `contributeReactProps` подставляет `component: AngularLink` (из `ngx-react-interop/router`) и `to`;
- поддерживает `queryParams`, `fragment`, `replaceUrl`, `state`;
- активное состояние: `muiRouterLinkActive` → `selected` / `aria-current`.

TDD:

- навигация по клику;
- Ctrl/Cmd-клик не перехватывается;
- корректный `href`;
- активное состояние;
- guards отменяют навигацию.

Docs: гайд Router links, демо в Breadcrumbs, Tabs, List и BottomNavigation.

Коммит: `feat(router): muiRouterLink for MUI navigation components`.

### Этап 19 — Lab (`ngx-mui-material/lab`) — _требует подтверждения пользователя_

Компоненты: `Masonry`, `Timeline`, `TimelineItem`, `TimelineSeparator`, `TimelineConnector`, `TimelineContent`, `TimelineDot`, `TimelineOppositeContent`, `TabContext`, `TabList`, `TabPanel`.

Peer `@mui/lab` с точной prerelease-версией, статус `experimental`, опция `lab` в `ng add`.

Если пользователь откажется: секция Lab в галерее остаётся со ссылками на MUI, в ROADMAP — _won't do_.

Коммит: `feat(lab): add Masonry and Timeline wrappers`.

### Этапы 20–21 — Data Grid (`ngx-mui-material/x-data-grid`, Community)

**Этап 20 — ядро.**

Подготовка:

- `npx ng g ./tools/schematics:entry-point --name=x-data-grid --peer=@mui/x-data-grid`;
- `ng add --packages=x-data-grid` (с тестом).

`MuiDataGrid`:

- все собственные props `DataGridProps`;
- все пары `x`/`onXChange` → `model()` (R1): `paginationModel`, `sortModel`, `filterModel`, `rowSelectionModel`, `columnVisibilityModel`, `rowModesModel`, `cellModesModel`, `density`;
- события `onRowClick`, `onCellClick`, `onCellEditStop`, `onProcessRowUpdateError` → outputs (R4);
- `processRowUpdate` → input-функция.

Шаблоны:

- `<ng-template muiGridCell="field" let-params>` → `renderCell` колонки;
- `muiGridEditCell` → `renderEditCell`; в шаблоне можно использовать наши контролы, значение передаётся в `apiRef.setEditCellValue`;
- `muiGridHeader` → `renderHeader`.

Директивы собираются через `contentChildren`, колонки сливаются в `computed`; `columns` пользователя не мутируются.

Остальное:

- `injectGridApiRef()` → `{ apiRef, ready: Signal<boolean> }` (по ADR 0010).
- Toolbar-компоненты: `Toolbar`, `ToolbarButton`, `ColumnsPanelTrigger`, `FilterPanelTrigger`, `ExportCsv`, `ExportPrint`, `QuickFilter`, `QuickFilterControl`, `QuickFilterClear`, `QuickFilterTrigger`.
- Слоты `toolbar` / `noRowsOverlay` / `loadingOverlay` через шаблоны.
- `*.browser.spec.ts`: виртуализация, resize колонок, клавиатурная навигация.

Страницы docs: Overview, Quickstart, Features (таблица Community/Pro/Premium с плашками), Demos (Real-time data и другие из Community).

Коммит: `feat(data-grid): add DataGrid wrapper with models, cell templates, toolbar and apiRef`.

**Этап 21 — страницы функций.**

Структура повторяет навигацию MUI X: демо на каждый подраздел Community; Pro/Premium-страницы — с плашкой «Pro — planned».

- **Layout**
- **Columns:** Definition, Dimensions, Visibility, Custom columns, Header, Menu, Autogeneration, Spanning, Groups, Ordering (Pro), Pinning (Pro), Recipes
- **Rows:** Definition, Updates, Height, Spanning, Master detail (Pro), Ordering (Pro), Pinning (Pro), Lazy loading (Pro)
- **Cells**
- **Editing:** Overview, Persistence, Custom edit component (с нашими контролами), Editing recipes
- **Sorting**
- **Filtering:** Overview, Quick filter, Customization, Header filters (Pro), Multi-filters (Pro), Server-side
- **Pagination**
- **Selection:** Row selection, Cell selection (Premium)
- **Export:** CSV, Print; Excel — Premium
- **Copy and paste**
- **Virtualization**
- **Accessibility**
- **Localization:** `ruRU` из `@mui/x-data-grid/locales`, демо EN/RU
- **Scrolling**
- **List view** (Pro)
- **Server-side data** (Community-часть)
- **Components:** Usage, Toolbar, Export, Quick Filter, Prompt Field, Formula Bar
- **Customization:** Styling basics, Styling recipes, Overlays, Custom subcomponents
- **Resources:** API object, Events, State, Performance
- Tree data, Row grouping, Aggregation, Pivoting, Formulas, Undo-redo, Charts integration, AI Assistant — Pro/Premium-плашки

В начале этапа сверить список с текущей навигацией MUI и обновить ROADMAP.

Коммит: `docs(data-grid): add Data Grid feature pages and demos`.

### Этапы 22–23 — Date and Time Pickers (`ngx-mui-material/x-date-pickers`, Community)

**Этап 22 — даты.**

Подготовка:

- entry point;
- `withDatePickers({ dateAdapter, adapterLocale, localeText })` — фича `provideMui`, с тестом порядка провайдеров;
- `MuiLocalizationProvider` — обёртка для локального переопределения;
- `ng add --packages=x-date-pickers --dateAdapter=…` (с тестом).

Компоненты: `DatePicker`, `DesktopDatePicker`, `MobileDatePicker`, `StaticDatePicker`, `DateCalendar`, `MonthCalendar`, `YearCalendar`, `DateField`, `PickersDay` (для слотов).

Специфика:

- все компоненты-значения — **контролы**: `value = model<TDate | null>()` (generic по адаптеру), `describeFormControlContract`; `touched` — при закрытии popper и blur поля;
- валидация:
  - `minDate`/`maxDate` — inputs, `shouldDisableDate` — input-функция;
  - `onError` → `(errored)` (R3: `error` — нативное имя);
  - ошибка валидации пикера (`invalidDate`, `minDate`, …) становится ошибкой формы через встроенный валидатор директивы, а её сообщения есть в `withMuiFormErrors`;
- `onAccept` → `(accept)` (R4);
- `slots` / `slotProps`;
- `*.browser.spec.ts` на открытие поповера.

Демо — с dayjs (devDependency docs, `dayjs/locale/ru`).

Коммит: `feat(date-pickers): add date pickers, calendars and fields`.

**Этап 23 — время, дата-время, гайды.**

Компоненты (все — контролы): `TimePicker`, `DesktopTimePicker`, `MobileTimePicker`, `StaticTimePicker`, `TimeClock`, `DigitalClock`, `MultiSectionDigitalClock`, `TimeField`, `DateTimePicker`, `DesktopDateTimePicker`, `MobileDateTimePicker`, `StaticDateTimePicker`, `DateTimeField`.

Страницы:

- Overview, Quickstart, Base concepts;
- Date / Time / Date Time components;
- Date Range / Time Range / Date Time Range — Pro-плашки;
- Field components;
- Validation (вместе с формами Angular), Components lifecycle, Shortcuts, Accessibility;
- Localization: Translated components, Date format and localization, UTC and timezones, Calendar systems;
- Customization: Custom subcomponents, Custom layout, Custom field, Custom opening button, Customization playground.

Коммит: `feat(date-pickers): add time and date-time pickers, clocks and guides`.

### Этап 24 — Страница Forms: сценарии и полная демо-форма

К этому моменту готовы все контролы Material UI и пикеры. Этап собирает страницу Integration → Forms по §1.6.

TDD:

- **24.1.** Unit-тесты `FakeRegistrationApi` (`ng g service`):
  - задержка;
  - режим `success` → данные;
  - `serverError` → `{ fieldErrors: { email, city }, formError }`;
  - `networkError` → reject.
- **24.2.** Общая конфигурация полей и валидации демо (`registration-fields.ts`): списки опций, сообщения EN/RU, валидаторы — `strongPassword`, `matchPassword`, `adult`, `atLeastOne`, `futureWorkingHours`, async `emailAvailable`. Unit-тесты на каждый валидатор.
- **24.3.** Три демо-компонента (`ng g component` в `pages/integration/forms/demos/`) с одинаковым UI и одной конфигурацией (DRY):
  - `registration-signal-forms`;
  - `registration-reactive-forms`;
  - `registration-template-driven`.

  Плюс панель управления (реализация, variant, size, showWhen, исход отправки).

- **24.4.** Разделы-сценарии 1–14 (§1.6), каждый — отдельное маленькое демо. Демо 14 — Transfer List как свой контрол.
- **24.5.** Сводка ошибок `Alert` со ссылками-фокусом; фокус на первое невалидное поле — утилита `focusFirstInvalid(formElement)`, тест.
- **24.6.** Тексты EN и RU; превью страницы для галереи; запись в каталоге (`id: forms`).
- **24.7.** E2E `forms.e2e.ts` для каждой реализации:
  - пустой submit → сводка ошибок + фокус;
  - заполнение всех полей с клавиатуры и мыши;
  - `success` → Snackbar + JSON;
  - `serverError` → ошибки на email/city + Alert;
  - `networkError` → Alert + Retry → `success`;
  - reset;
  - переключение `showWhen`;
  - axe без critical/serious.
- **24.8.** Включить в `check:catalog` проверку «каждый `formControl: true` есть в главном демо» и unit-тест docs на это же.

Коммит: `docs(forms): forms guide with scenarios and a complete registration form demo`.

### Этапы 25–26 — Charts (`ngx-mui-material/x-charts`, Community)

**Этап 25 — типы графиков.**

Подготовка: entry point, `ng add --packages=x-charts`.

Компоненты: `BarChart`, `LineChart` (включая Area), `PieChart`, `ScatterChart`, `SparkLineChart`, `Gauge`, `GaugeContainer`, `RadarChart`, `RadialBarChart`/`RadialLineChart` (сверить, что они Community и экспортируются), `ChartsDataProvider`.

Специфика:

- данные (`series`, `xAxis`, `dataset`) — inputs;
- `valueFormatter` — input-функция;
- события `(itemClick)`, `(axisClick)`, `(highlightChange)` (R1 для `highlightedItem`);
- `*.browser.spec.ts` на размеры SVG.

Страницы: Overview, Quickstart, Examples, Bars, Lines, Pie, Scatter, Sparkline, Gauge, Radar, Radial. Heatmap, Funnel, Sankey, Candlestick — Pro/Premium-плашки.

Коммит: `feat(charts): add bar, line, pie, scatter, sparkline, gauge and radar charts`.

**Этап 26 — композиция и функции.**

Композиция — по ADR 0009 (итог S7), один из двух вариантов:

- вложенные обёртки `ChartContainer`, `ChartsSurface`, `BarPlot`, `LinePlot`, `AreaPlot`, `MarkPlot`, `ScatterPlot`, `PiePlot`, `ChartsXAxis`, `ChartsYAxis`, `ChartsGrid`, `ChartsLegend`, `ChartsTooltip`, `ChartsReferenceLine`, `ChartsAxisHighlight`, `ChartsClipPath`;
- `MuiChartComposer` с декларативной конфигурацией.

Страницы функций: Accessibility, Animation, Axes, Brush, Custom components, Composition, Dataset, Highlighting, Label, Legend, Localization, Performance, Stacking, Styling, Radial axes, References, Toolbar, Tooltip, CSP, Data Grid integration. Export и Zoom and pan — Pro-плашки.

Коммит: `feat(charts): add chart composition and feature guides`.

### Этап 27 — Tree View (`ngx-mui-material/x-tree-view`, Community)

Подготовка: entry point, `ng add --packages=x-tree-view`.

Компоненты и API:

- `SimpleTreeView` + `TreeItem` — вложенность через контекст (проверить аудитом);
- `RichTreeView` — данные через `items`, `getItemId`, `getItemLabel`, `isItemDisabled`;
- модели `[(selectedItems)]`, `[(expandedItems)]` (R1);
- события `(itemClick)`, `(itemFocus)`;
- label editing: `isItemEditable`, `(itemLabelChange)`;
- кастомизация элемента через шаблон слота `item`;
- `injectTreeViewApiRef()`.

Страницы:

- Overview, Quickstart;
- Simple Tree View: Items, Selection, Expansion, Customization, Focus;
- Rich Tree View: Items, Selection, Expansion, Customization, Focus, Label editing; Virtualization, Lazy loading, Ordering — Pro-плашки;
- Accessibility, Item customization.

Коммит: `feat(tree-view): add SimpleTreeView, RichTreeView and TreeItem wrappers`.

### Этап 28 — Scheduler (`ngx-mui-material/x-scheduler`, experimental)

Пакет в beta:

- версия фиксируется точно, peer-диапазон `>=9.0.0-beta.16 <10`;
- весь entry point помечен `@experimental`, в docs — плашка «Beta upstream»;
- опция `x-scheduler` в `ng add` (с пометкой experimental).

Компоненты: `EventCalendar` (Community). Перед началом этапа — инвентаризация экспортов `@mui/x-scheduler` (`node -e "console.log(Object.keys(require('@mui/x-scheduler')))"`) и обновление ROADMAP (например, `EventDialog`). `EventTimeline` — Premium, переносится на после 1.0.

Специфика:

- события и ресурсы — inputs;
- `[(view)]`, `[(visibleDate)]`;
- `(eventsChange)` (R1 для `events`);
- drag/resize — `*.browser.spec.ts`.

Страницы:

- Overview, Quickstart, Timezones, Accessibility;
- Event Calendar: Events, Resources, Navigation, Drag interactions, Editing, Views, Responsiveness, Preferences, Localization;
- Event dialog;
- Recurring events, Lazy loading, Event Timeline — Premium-плашки.

Коммит: `feat(scheduler): add experimental EventCalendar wrapper`.

### Этап 29 — Chat (`ngx-mui-material/x-chat`, experimental)

Пакет в alpha: точная версия, `@experimental`, опция в `ng add`.

Шаги:

- инвентаризация компонентов: страница https://mui.com/x/react-chat/all-components/ и экспорты пакета → ROADMAP;
- `ChatBox` и building blocks (список — по итогам инвентаризации).

Angular-специфика: `chatAdapter(...)` — адаптер бэкенда из Angular-сервиса (`HttpClient`/`fetch` streaming → интерфейс адаптера MUI X Chat). Тесты на стриминг и ошибки.

Страницы:

- Overview, Quickstart, Components, Accessibility;
- ChatBox, Backend Connection, Error Handling;
- Customization: Overview, Look & Feel, Structure;
- Advanced: Building Blocks, Display, Behavior, Multi-conversation, AI and agents;
- Reference: Hooks (Angular-эквиваленты или N/A), Selectors, Events & Callbacks, Performance.

Коммит: `feat(chat): add experimental ChatBox wrapper and Angular backend adapter`.

### Этап 30 — Сквозное качество

- **30.1. SSR.** По ADR 0006:
  - если docs пререндерятся с React-разметкой — e2e «HTML содержит `MuiButton-root`» для каждой страницы;
  - иначе — `projects/ssr-app` (`ng g application ssr-app --ssr`) с одной страницей на каждый entry point и e2e как в interop.

  Отдельно проверить SSR формы со всеми контролами.

- **30.2. a11y.** E2E axe по всем страницам — без critical/serious; исправить найденное.
- **30.3. Производительность.** Бандл docs (`ng build --stats-json`); проверка tree-shaking: импорт `MuiButton` не тянет Data Grid (тест на `dist`: в чанке нет `x-data-grid`).
- **30.4.** Финализировать compat-матрицу CI и страницу Supported platforms. `test:ng-add` — на минимальной (22) и последней версии Angular.
- **30.5.** Убрать все заглушки из гайдов; собрать FAQ из накопленных вопросов.

Коммит: `test(repo): SSR, accessibility and bundle checks across all entry points`.

### Этап 31 — Релиз 1.0.0 — _publish и push только с разрешения_

По скиллу `release`:

1. verify.
2. Версия `1.0.0`. Превью-версии `0.x` до этого — только если пользователь попросит.
3. CHANGELOG.
4. Smoke-тест tarball:
   - `test:ng-add`;
   - ручной сценарий из README в свежем `ng new` (CSR и SSR).
5. Коммит `chore(release): 1.0.0`.
6. **Спросить пользователя** → tag `v1.0.0` → push → release workflow публикует пакет и деплоит docs.

### После 1.0 — Pro/Premium (отдельные этапы, тот же процесс)

| Этап | Содержание                                                                                                                                                                            |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P0   | `withMuiXLicense(key)` — фича `provideMui`, вызывает `LicenseInfo.setLicenseKey`; опция `licenseKey` в `ng add`; секрет `MUI_X_LICENSE_KEY` в CI, чтобы в docs не было водяного знака |
| P1   | `x-data-grid-pro` (`DataGridPro`): pinning, reordering, tree data, master-detail, lazy loading, header filters, multi-filters, list view                                              |
| P2   | `x-data-grid-premium`: row grouping, aggregation, pivoting, Excel export, cell selection, clipboard, formulas, AI assistant, charts integration                                       |
| P3   | `x-date-pickers-pro`: Date/Time/DateTime Range pickers (контролы с `[start, end]`), calendars, fields                                                                                 |
| P4   | `x-charts-pro` / premium: Heatmap, Funnel, Sankey, Candlestick, zoom & pan, export                                                                                                    |
| P5   | `x-tree-view-pro`: lazy loading, ordering, virtualization                                                                                                                             |
| P6   | `x-scheduler-premium`: EventTimeline, recurring events, lazy loading                                                                                                                  |

### Бэклог (предложения — нужно ли, решает пользователь)

- Angular CDK component harnesses в `ngx-mui-material/testing` (`MuiButtonHarness`, `MuiTextFieldHarness` …) — привычный для Angular способ тестировать приложения.
- Императивные сервисы в духе Angular Material: `MuiDialogService.open(Component, data)`, `MuiSnackbarService.open(message)`.
- `ng update` миграции (`migrations.json`) для breaking changes после 1.0.
- Visual regression (скриншоты Playwright) на превью.
- `release-please` для автоматического CHANGELOG из conventional commits (сейчас CHANGELOG ручной, как в interop).
- `size-limit` на entry points, stylelint для SCSS в docs.

---

## 6. ROADMAP.md — формат и содержание

`docs/ROADMAP.md` (на русском, как план) — единственный трекер. Обновляется скиллом `track-roadmap` в момент начала и завершения каждой задачи; согласованность проверяет `check:catalog`.

Структура:

1. **Легенда:** `[ ]` todo, `[~]` in progress, `[x]` done, `[-]` won't do (с причиной), `⏸` blocked (с причиной).
2. **Сводка этапов** — таблица: Этап | Название | Статус | Коммит этапа | Коммит ревью | Файл ревью.
3. **Предварительные и сквозные задачи** — чекбоксы всех шагов этапов 0–4, 6, 18, 24, 30, 31 по номерам шагов из PLAN (например, `- [ ] 0.7 Тест-таргет и coverage-гейт`), а также расширения `ng add` на каждом X-этапе.
4. **Компоненты** — таблица на каждый этап 5–29, одна строка на экспорт. Колонки:
   - `id` экспорта;
   - Страница (id записи каталога);
   - MUI export;
   - Селектор;
   - Children (`context` / `collect` / `data` / `—`);
   - Spec;
   - Wrapper;
   - check:props;
   - Форм-контрол (`—` / `value` / `checked`) + контракт форм ✓;
   - В демо Forms;
   - Docs EN;
   - Docs RU;
   - Demos (сделано/всего);
   - Preview;
   - Статус.

   Строки — все компоненты из этапов выше (полный список ниже).

5. **Страницы документации** — чекбоксы гайдов, страницы Forms (14 сценариев + главное демо + 3 реализации) и всех страниц разделов MUI X (списки из этапов 21, 23, 25, 26, 27, 28, 29), включая Pro-плашки.
6. **Открытые вопросы и решения** — ссылки на ADR и ответы пользователя.
7. **После 1.0** и **Бэклог** — как в §5.

Полный перечень строк раздела «Компоненты» (`id` → MUI export; контролы помечены `*`):

- **Inputs:** autocomplete*, button, button-base, button-group, checkbox*, fab, filled-input*, form-control, form-control-label, form-group, form-helper-text, form-label, icon-button, input*, input-adornment, input-base*, input-label, menu-item, native-select*, number-field*?, outlined-input*, radio, radio-group*, rating*, select*, slider*, switch*, text-field*, textarea-autosize*, toggle-button, toggle-button-group*, transfer-list (рецепт своего контрола).
- **Data display:** avatar, avatar-group, badge, chip, divider, icon, svg-icon, mui-icon (Material Icons), list, list-item, list-item-avatar, list-item-button, list-item-icon, list-item-text, list-subheader, table, table-body, table-cell, table-container, table-footer, table-head, table-pagination, table-row, table-sort-label, tooltip, typography.
- **Feedback:** alert, alert-title, backdrop, circular-progress, dialog, dialog-actions, dialog-content, dialog-content-text, dialog-title, linear-progress, skeleton, snackbar, snackbar-content.
- **Surfaces:** accordion, accordion-actions, accordion-details, accordion-summary, app-bar, card, card-action-area, card-actions, card-content, card-header, card-media, paper, toolbar.
- **Navigation:** bottom-navigation, bottom-navigation-action, breadcrumbs, drawer, swipeable-drawer, link, menu, menu-list, menubar?, mobile-stepper, pagination, pagination-item, speed-dial, speed-dial-action, speed-dial-icon, step, step-button, step-connector, step-content, step-icon, step-label, stepper, tab, tab-scroll-button, tabs.
- **Layout:** box, container, grid, stack, image-list, image-list-item, image-list-item-bar.
- **Utils:** click-away-listener, css-baseline, scoped-css-baseline, global-styles, modal, no-ssr, popover, popper, portal, collapse, fade, grow, slide, zoom, media-query (`muiMediaQuery`), color-scheme (`injectColorScheme`).
- **Core / forms:** form-control-binding (`MuiFormControlBinding`), field-state (`injectMuiFieldState`), form-errors (`withMuiFormErrors`), dom-attributes, mui-props.
- **Установка:** ng-add (+ опции на каждый X-пакет).
- **Router:** router-link (`muiRouterLink`).
- **Lab:** masonry, timeline, timeline-item, timeline-separator, timeline-connector, timeline-content, timeline-dot, timeline-opposite-content, tab-context, tab-list, tab-panel.
- **Data Grid:** data-grid, grid-cell-template, grid-edit-cell-template, grid-header-template, grid-api-ref, toolbar, toolbar-button, columns-panel-trigger, filter-panel-trigger, export-csv, export-print, quick-filter, quick-filter-control, quick-filter-clear, quick-filter-trigger.
- **Date and Time Pickers:** with-date-pickers, localization-provider, date-picker*, desktop-date-picker*, mobile-date-picker*, static-date-picker*, date-calendar*, month-calendar*, year-calendar*, date-field*, pickers-day, time-picker*, desktop-time-picker*, mobile-time-picker*, static-time-picker*, time-clock*, digital-clock*, multi-section-digital-clock*, time-field*, date-time-picker*, desktop-date-time-picker*, mobile-date-time-picker*, static-date-time-picker*, date-time-field*.
- **Charts:** bar-chart, line-chart, pie-chart, scatter-chart, spark-line-chart, gauge, gauge-container, radar-chart, radial-bar-chart?, radial-line-chart?, charts-data-provider, chart-container, charts-surface, bar-plot, line-plot, area-plot, mark-plot, scatter-plot, pie-plot, charts-x-axis, charts-y-axis, charts-grid, charts-legend, charts-tooltip, charts-reference-line, charts-axis-highlight (состав композиции — по ADR 0009).
- **Tree View:** simple-tree-view, rich-tree-view, tree-item, tree-view-api-ref.
- **Scheduler:** event-calendar (+ по итогам инвентаризации).
- **Chat:** chat-box (+ по итогам инвентаризации).

`?` — существование в установленной версии проверяется на этапе; если компонента нет — `[-] N/A`.

---

## 7. CLAUDE.md (содержание)

На английском, по образцу interop:

**Project** — что это за проект; ссылки на `docs/PLAN.md`, `docs/ROADMAP.md`, `docs/adr/`.

**Layout** — дерево из §2. Отдельно оговорить разницу между `tools/schematics` (dev-генераторы) и `projects/ngx-mui-material/schematics` (поставляемый `ng add`).

**Commands** — таблица скриптов из §3.4: один тест-файл, browser-тесты, схематики, `ng add` smoke, docs, превью, e2e.

**Non-negotiable rules:**

- _Process:_
  - TDD (скилл `tdd`);
  - компоненты создаются только через `ng g` и схематики;
  - DoD-W;
  - `npm run verify` перед коммитом;
  - коммит этапа → ревью → коммит исправлений;
  - ROADMAP обновляется на каждой задаче;
  - push, `gh repo create`, `npm publish` — только с разрешения.
- _Principles:_
  - SRP — обёртка отвечает за маппинг одного компонента; провайдеры, атрибуты, привязка форм, состояние поля и коллекторы — отдельные единицы;
  - OCP — интеграции добавляются директивами на `contributeReactProps` или host-директивами, а не правкой обёрток;
  - DIP — `MuiFormControlBinding` зависит от `MUI_VALUE_HOST`;
  - KISS/YAGNI — никаких фич сверх MUI, кроме Angular-интеграций из плана;
  - DRY — общие примитивы core, контракт-тесты, единый каталог; `naming.cjs` — единственный источник имён, `versions.ts` — единственный источник версий для `ng add`.
- _Angular:_ правила 1–12 из §1.3; zoneless; Angular-классы не в `.tsx`; префиксы селекторов.
- _Forms:_ §1.6 — контрол = `hostDirectives: [MUI_DOM_ATTRIBUTES, MuiFormControlBinding]` + `provideMuiValueHost` + поля Signal Forms + `injectMuiFieldState`. На месте использования атрибуты `reactValueAccessor` не нужны.
- _React:_ только function components; правила hooks; StrictMode-safe эффекты; `.tsx` — только для внутренних React-хелперов.
- _SSR:_ правила interop.

**Wrapper anatomy** — эталон из §1.3, эталон контрола из §1.6, таблица имён из §1.4, ссылки на ADR.

**Testing notes:** `flush()`, `renderWrapper`, `describeWrapperContract`, `describeFormControlContract`, browser-тесты, `provideMuiTesting`, MUI анимирует цвета (поэтому `waitFor`), подводные камни из спайков.

**Docs:** правила NG-DOC, EN+RU, демо по разделам MUI, превью, каталог, страница Forms (каждый новый контрол добавляется в главное демо).

**Commits:** Conventional Commits, `scope-enum`, примеры.

**Don't:**

- не добавлять `@mui/*` в `dependencies`;
- не публиковать API без TSDoc, docs EN/RU и демо;
- не копировать тексты MUI дословно;
- не пушить и не публиковать без разрешения;
- не править `ngx-react-interop` из этого репозитория — изменения interop (например, вариант B для форм) делаются в соседнем репо только по согласованию.

## 8. Скиллы `.claude/skills/`

| Скилл                 | Когда                                      | Содержание                                                                                                                                                                                                            |
| --------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tdd`                 | перед любым кодом                          | цикл red-green-refactor, команды одного файла, browser-тестов и схематиков, шаблоны спеков (`renderWrapper`, `describeWrapperContract`, `describeFormControlContract`, server platform), правило «баг → сначала тест» |
| `create-wrapper`      | новая обёртка                              | «Общий рецепт» из §5 шаг за шагом, флаги схематика, таблица имён, аудит children, слоты, DoD-W                                                                                                                        |
| `create-form-control` | новый контрол формы (в т. ч. свой, не MUI) | §1.6: host-директивы, `provideMuiValueHost`, поля Signal Forms, `injectMuiFieldState`, когда ставить `touched`, сообщения ошибок, 9 сценариев контракта, добавление в демо Forms                                      |
| `write-docs`          | любая страница docs                        | NG-DOC page/category, демо по разделам MUI, `t()` и EN/RU, playground, превью, каталог, правила текста (своими словами, ссылка на MUI)                                                                                |
| `verify`              | перед коммитом                             | `npm run verify`, таблица гейтов, что делать при падении                                                                                                                                                              |
| `stage-review`        | после коммита этапа                        | `/code-review high` на коммит этапа, `docs/reviews/CHECKLIST.md`, ручная проверка docs (`preview_start docs`), файл `docs/reviews/stage-NN.md`, коммит исправлений                                                    |
| `track-roadmap`       | старт и финиш задачи                       | как ставить `[~]`/`[x]`/`[-]`, сводка этапов с хешами, синхронизация с каталогом, `check:catalog`                                                                                                                     |
| `release`             | только по запросу                          | verify, версия, CHANGELOG, `test:ng-add`, smoke tarball (CSR + SSR), подтверждение пользователя перед tag/push/publish                                                                                                |
| `upgrade-deps`        | обновление Angular/React/MUI               | `npm view`, обновление, `check:props` (новые props MUI → новые inputs), обновление `versions.ts` у `ng add`, compat-матрица, CHANGELOG                                                                                |

---

## 9. Критичные файлы и что переиспользуем из `../angular-react-interop`

- **Конфиги** — основа: `eslint.config.js`, `.prettierrc`, `.prettierignore`, `.editorconfig`, `.gitignore`, `tsconfig.json` (адаптировать префиксы и пути).
- **CI/CD** — основа: `.github/workflows/ci.yml`, `release.yml`, `scripts/release-notes.mjs` (→ `tools/release-notes.mjs`).
- **Скиллы** — структура: `.claude/skills/{tdd,verify,release,write-docs}`. Из `release` берём сценарий smoke-теста в свежем `ng new`.
- **Эталоны маппинга** — `projects/showcase/src/bridges/mui/{autocomplete,text-field,slider,dialog,list}.ts`: `outputs: { valueChange: { prop: 'onChange', map } }`, `AngularTemplate` в `renderOption`, `formErrorProps`.
- **Формы** — `projects/ngx-react-interop/forms/src/lib/react-value-accessor.ts`: на его примере обосновано, почему нужна своя host-директива (§1.6). `formErrorProps` переиспользуется.
- **API interop:** `injectReactComponent`, `contributeReactProps`, `ReactSlot`, `provideReactInterop`/`withReactProviders`/`reactProvider`/`withStrictMode`, `provideReactScope`, `formErrorProps`, `AngularTemplate`, `AngularLink`, `flushReact`, `provideReactInteropTesting`, `provideReactInteropServer`.
- **ADR interop** 0002, 0003, 0008, 0010, 0013 — ограничения, на которые опираются наши ADR: children, `display: contents`, приоритет вкладов props, sync flush, SSR.

---

## 10. Verification

После каждого этапа:

1. `npm run verify` — все гейты зелёные. Набор гейтов растёт по этапам; какие гейты активны, указано в ROADMAP.
2. `npx ng test ngx-mui-material --watch=false --coverage` — покрытие ≥ 90 %.
3. `npm run test:browser` — layout-тесты в Chromium.
4. `npm run test:schematics` и (с этапа 6) `npm run test:ng-add` — `ng add` работает в чистом приложении.
5. `npm run check:props && npm run check:catalog` — нет пропусков props и DoD (с этапа 24 — и полноты демо Forms).
6. `npm run build && npm run check:package` — пакет корректен (publint, attw): каждый entry point есть в `exports` в `dist/ngx-mui-material/package.json`, `schematics/collection.json` на месте.
7. `npm run build:docs && npm run test:e2e` — все страницы каталога открываются в EN и RU, нет ошибок консоли, axe чист; с этапа 24 проходят сценарии формы.
8. Ручная проверка в браузере (`preview_start docs`):
   - лендинг;
   - галерея (превью light/dark);
   - страница каждого нового компонента: демо, исходники, playground, RU, тёмная тема;
   - для контролов — страница Forms (отправка: успех, ошибка сервера, сетевая ошибка).
9. `git log --oneline` — коммит этапа и коммит ревью в формате Conventional Commits; `docs/reviews/stage-NN.md` и ROADMAP обновлены.

Финальная проверка перед 1.0 (этап 31): `test:ng-add` на Angular 22 и latest, сценарий README в свежем приложении, `ng build`, клик по кнопке, отправка демо-формы; SSR — `curl` возвращает HTML с `MuiButton-root`.
