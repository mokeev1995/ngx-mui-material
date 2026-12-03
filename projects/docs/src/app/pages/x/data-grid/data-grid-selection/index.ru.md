Пользователь выбирает строки щелчком или столбцом флажков.

Документация MUI: <https://mui.com/x/react-data-grid/row-selection/>.

## Выбор строк

`[(rowSelectionModel)]` — объект `{ type: 'include' | 'exclude', ids: Set }`; тип `exclude` значит «все строки, кроме этих». `checkboxSelection` добавляет столбец флажков, `disableRowSelectionOnClick` запрещает выбор щелчком, `isRowSelectable` закрывает отдельные строки. `keepNonExistentRowsSelected` помнит идентификаторы строк, которых нет на странице.

{{ NgDocActions.demo('DataGridSelectionBasicDemo') }}

## Pro и Premium

Выбор диапазона ячеек — возможность Premium.
