Фильтры сужают набор строк. Пользователь открывает панель фильтров из панели инструментов или меню столбца; фильтр можно задать и из кода.

Документация MUI: <https://mui.com/x/react-data-grid/filtering/>.

## Обзор

`[(filterModel)]` хранит условия фильтра (`field`, `operator`, `value`). Демо начинает с «возраст > 60», и панель его показывает.

{{ NgDocActions.demo('DataGridFilteringBasicDemo') }}

## Быстрый фильтр и настройка

Быстрый фильтр — поле поиска в панели инструментов: соберите его из `mui-grid-quick-filter` и его частей, см. [Data Grid Toolbar](/x/data-grid/data-grid-toolbar). Столбец настраивает операторы через `filterOperators`; `getApplyQuickFilterFn` меняет правило совпадения быстрого фильтра.

## Фильтрация на сервере

`filterMode="server"` оставляет фильтрацию вам, см. [Данные с сервера](/x/data-grid/data-grid-server-side-data).

## Pro и Premium

Фильтры в заголовке и составные фильтры — возможности Pro, см. [Pro и Premium](/x/data-grid/data-grid-pro-premium).
