`mui-stack` раскладывает дочерние элементы в одном направлении с равными отступами.

Документация MUI: <https://mui.com/material-ui/react-stack/>.

## Базовый пример

{{ NgDocActions.demo('StackBasicDemo') }}

## Направление

{{ NgDocActions.demo('StackDirectionDemo') }}

## Разделители

{{ NgDocActions.demo('StackDividersDemo') }}

## Адаптивные значения

{{ NgDocActions.demo('StackResponsiveDemo') }}

## Песочница

{{ NgDocActions.playground('StackPlayground') }}

## Особенности Angular

- `direction` по умолчанию `column`; может отличаться по брейкпоинтам.
- `spacing` — множитель отступа темы.
- `useFlexGap` по умолчанию `true` (в MUI — `false`): проецируемые элементы не являются прямыми детьми стека, поэтому отступы на margin до них не дотянулись бы, а flex-`gap` работает. Проп `divider` из MUI не поддерживается: MUI вставляет его между React-детьми. Поставьте `mui-divider` между элементами, как в демо.

## Доступность

Обратные направления меняют только вид, но не порядок чтения.

## API

`MuiStack`. React API: <https://mui.com/material-ui/api/stack/>.
