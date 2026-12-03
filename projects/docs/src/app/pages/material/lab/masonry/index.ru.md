Masonry раскладывает элементы разной высоты по колонкам без пустот. Он входит в lab-пакет MUI, поэтому нужен `@mui/lab`, а импортируется из `ngx-mui-material/lab`. `mui-masonry` — это `Masonry` из MUI, каждый элемент — `mui-masonry-item`.

Документация MUI: <https://mui.com/material-ui/react-masonry/>.

## Базовый пример

`columns` — число колонок, `spacing` — промежуток в долях отступа темы.

{{ NgDocActions.demo('MasonryBasicDemo') }}

## Картинки

Картинки разной высоты; задайте им высоту, чтобы раскладка была известна до загрузки.

{{ NgDocActions.demo('MasonryImageDemo') }}

## Колонки

`columns` принимает число или объект по брейкпоинтам.

{{ NgDocActions.demo('MasonryColumnsDemo') }}

## Промежутки

`spacing` принимает число или объект по брейкпоинтам.

{{ NgDocActions.demo('MasonrySpacingDemo') }}

## Последовательная раскладка

По умолчанию элемент попадает под самую короткую колонку. С `[sequential]="true"` элементы заполняют колонки по очереди, в порядке разметки.

{{ NgDocActions.demo('MasonrySequentialDemo') }}

## Серверный рендеринг

Раскладка считается в браузере. `defaultColumns`, `defaultHeight` и `defaultSpacing` задают значения, с которыми сервер рисует страницу до этого.

{{ NgDocActions.demo('MasonrySsrDemo') }}

## Playground

{{ NgDocActions.playground('MasonryPlayground') }}

## Особенности Angular

Раскладка MUI читает элементы как прямых детей корня и задаёт им порядок, поэтому masonry сам рендерит свои `mui-masonry-item` (тот же механизм, что у `mui-tabs` и `mui-tab`). Кладите каждый элемент в `mui-masonry-item`, в том числе внутри `@for` и `@if`; всё остальное, положенное прямо в masonry, отбрасывается. Элемент — это MUI `Box`, поэтому у него есть `sx`, `className` и `component`.

Раскладка считается в браузере: на сервере и в jsdom элементы остаются в одной колонке. Задавайте высоту элементам до загрузки (у картинки — `height`, иначе фиксированную высоту в `sx`), иначе masonry ждёт их.

## Доступность

Masonry меняет только визуальный порядок (`order` в CSS), порядок чтения остаётся как в разметке. Не делайте элементы зависимыми друг от друга.
