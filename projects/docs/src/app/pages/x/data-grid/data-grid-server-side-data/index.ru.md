Если данные лежат на сервере, таблица не страничит, не сортирует и не фильтрует сама, а передаёт это вам.

Документация MUI: <https://mui.com/x/react-data-grid/server-side-data/>.

## Серверный режим

Задайте `paginationMode="server"`, `sortingMode="server"` и `filterMode="server"` и передайте общее число строк в `rowCount`. Слушайте `(paginationModelChange)`, `(sortModelChange)` и `(filterModelChange)`, запрашивайте нужную страницу и кладите её в `rows`; пока идёт запрос, показывайте `[loading]`. Демо использует поддельный запрос с задержкой.

{{ NgDocActions.demo('DataGridServerSideDataBasicDemo') }}

## Особенности Angular

- С парой `[x]`/`(xChange)` вместо `[(x)]` запрос делается в обработчике. В настоящем приложении используйте `HttpClient` или `httpResource` и отменяйте предыдущий запрос.
- Встроенный источник данных с ленивой загрузкой — возможность Pro, см. [Pro и Premium](/x/data-grid/data-grid-pro-premium).
