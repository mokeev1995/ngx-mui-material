Индикаторы прогресса показывают, что что-то происходит. `mui-circular-progress` и `mui-linear-progress` показывают `CircularProgress` и `LinearProgress` из MUI: неопределённые, пока длительность неизвестна, и определённые, когда известна доля выполненного.

Документация MUI: <https://mui.com/material-ui/react-progress/>.

## Круговой

По умолчанию неопределённый. `color` выбирает цвет палитры (`inherit` берёт цвет текста), `size` — диаметр.

{{ NgDocActions.demo('ProgressBasicDemo') }}

## Определённый

`variant="determinate"` и `[value]` от 0 до 100, для обеих форм.

{{ NgDocActions.demo('ProgressDeterminateDemo') }}

## С подписью

Подпись — ваш собственный элемент: поместите текст поверх круга или рядом с полосой.

{{ NgDocActions.demo('ProgressLabelDemo') }}

## Линейный

`indeterminate`, `buffer` (`value` и `valueBuffer`) и `query` (неопределённая полоса, идущая в обратную сторону).

{{ NgDocActions.demo('ProgressLinearDemo') }}

## Не вошло

На странице MUI есть ещё интерактивный пример с плавающей кнопкой и отложенное появление. Оба собираются из показанных частей и обёртки Fab.

## Задержка показа

Индикатор показывают только после задержки, чтобы быстрые операции не вызывали мерцания.

{{ NgDocActions.demo('ProgressDelayDemo') }}

## Прогресс в действии

Кнопка, вокруг которой во время работы показывается индикатор.

{{ NgDocActions.demo('ProgressInteractiveDemo') }}

## Песочница

{{ NgDocActions.playground('ProgressPlayground') }}

## Особенности Angular

- Компоненты только показывают состояние: выходов нет. Передавайте `value` из сигнала.
- Zoneless-обнаружение изменений обновляет полосу при смене сигнала; `NgZone` для таймеров не нужен.

## Доступность

У корня `role="progressbar"`, а определённый индикатор сообщает `aria-valuenow`. Собственного текста у индикатора нет: задайте имя через `aria-label` (или `aria-labelledby`).

## API

`MuiCircularProgress`, `MuiLinearProgress`. React API: <https://mui.com/material-ui/api/circular-progress/>, <https://mui.com/material-ui/api/linear-progress/>.
