Ячейки и строки редактируются, если у столбца `editable: true`. Ячейка редактируется по двойному клику или `Enter`; при `editMode="row"` редактируется вся строка сразу.

Документация MUI: <https://mui.com/x/react-data-grid/editing/>.

## Обзор и сохранение

`[(rowModesModel)]` и `[(cellModesModel)]` хранят, какие строки или ячейки сейчас редактируются, поэтому начать и закончить редактирование можно своими кнопками. `processRowUpdate` получает изменённую строку и возвращает строку, которую нужно сохранить; чтобы отклонить правку, верните отклонённый промис или бросьте ошибку и обработайте её в `onProcessRowUpdateError`. Сохраняйте на сервер здесь.

{{ NgDocActions.demo('DataGridEditingBasicDemo') }}

## Свой редактор

`muiGridEditCell` заменяет редактор шаблоном, см. страницу [Data Grid](/x/data-grid/data-grid): передайте значение через `params.api.setEditCellValue({ id, field, value })`, закончите через `stopCellEditMode`. Внутри работают обёртки `mui-text-field`, `mui-select` и другие.

## Рецепты

События `(rowEditStart)`, `(rowEditStop)`, `(cellEditStart)` и `(cellEditStop)` позволяют отменить редактирование при потере фокуса или проверить значение до конца правки.
