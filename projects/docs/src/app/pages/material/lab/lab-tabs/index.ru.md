`mui-tab-context`, `mui-tab-list` и `mui-tab-panel` — lab-API вкладок в MUI: контекст хранит выбранное значение, список показывает вкладки, а каждая панель показывает содержимое, когда выбрано её значение. Они входят в lab-пакет MUI, поэтому нужен `@mui/lab`, а импортируются из `ngx-mui-material/lab`. Сами вкладки — `mui-tab` из `ngx-mui-material/material`.

Документация MUI: <https://mui.com/material-ui/react-tabs/#lab-api>.

## Базовый пример

`[(value)]` на `mui-tab-context` хранит значение выбранной вкладки. У каждого `mui-tab` и его `mui-tab-panel` одно общее `value`.

{{ NgDocActions.demo('LabTabsBasicDemo') }}

## Особенности Angular

- `mui-tab-list` записывает выбранное значение обратно в контекст, поэтому достаточно `[(value)]`. Ещё у него есть выход `(changed)` с новым значением, а входы те же, что у `mui-tabs` (`variant`, `orientation`, `centered`, `scrollButtons`, …), кроме `value`.
- Список сам рендерит свои `mui-tab` и выдаёт каждому `id` и `aria-controls` его панели (ADR 0004).
- Панель рендерит содержимое, только пока выбрано её значение; `[keepMounted]="true"` оставляет его в DOM (скрытым).
- Контекст не показывает своего элемента, а `mui-tab-list` и `mui-tab-panel` требуют его как предка.

## Доступность

Дайте списку `aria-label`. Список и панели связаны через `aria-controls` и `aria-labelledby`, их ставят lab-компоненты.
