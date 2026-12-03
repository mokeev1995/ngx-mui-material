Как таблица занимает место, как раскладываются строки и почему таблица с тысячами строк не тормозит. Таблица — обычный блок: она занимает ширину родителя, и ей нужна высота.

Документация MUI: <https://mui.com/x/react-data-grid/layout/>, <https://mui.com/x/react-data-grid/virtualization/>, <https://mui.com/x/react-data-grid/scrolling/>.

## Макет

Задайте родителю высоту или включите `autoHeight`, чтобы таблица росла вместе со строками. `density` — модель (`[(density)]`): `compact`, `standard` или `comfortable`. В таблице ниже 500 строк; кнопки плотности меняют высоту строки.

{{ NgDocActions.demo('DataGridLayoutBasicDemo') }}

## Виртуализация

В DOM лежат только строки (и столбцы) из видимой области и небольшой запас. Запас задают `rowBufferPx` и `columnBufferPx`. `disableVirtualization` выключает виртуализацию для печати или тестов, но таблица с множеством строк тогда тормозит.

В jsdom нет раскладки, поэтому виртуализации там нет. Проверяйте её в настоящем браузере (`*.browser.spec.ts`).

## Прокрутка

Таблица прокручивается внутри своего контейнера. К ячейке или строке можно прокрутить через API-объект: `apiRef.current.scrollToIndexes({ rowIndex, colIndex })`, см. [Ресурсы](/x/data-grid/data-grid-resources).

## Особенности Angular

- Таблица рисуется только в браузере (см. руководство по SSR).
- Оберните `mui-data-grid` в элемент с высотой: у самой обёртки `display: contents`.
