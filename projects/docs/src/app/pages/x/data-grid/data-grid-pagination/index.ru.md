Community-таблица делит строки на страницы, не больше 100 на странице.

Документация MUI: <https://mui.com/x/react-data-grid/pagination/>.

## Пагинация

`[(paginationModel)]` хранит страницу и её размер, `pageSizeOptions` перечисляет размеры, которые предлагает подвал. Спрятать подвал можно через `hideFooter`; `autoPageSize` подгоняет страницу под высоту. Пагинация на сервере описана в разделе [Данные с сервера](/x/data-grid/data-grid-server-side-data).

{{ NgDocActions.demo('DataGridPaginationBasicDemo') }}

## Pro и Premium

Размер страницы больше 100 требует Pro-таблицы.
