`mui-textarea-autosize` — это textarea, которая растёт вместе с текстом. У неё нет метки, рамки и подсказки: это голый кирпичик, на котором стоят многострочные текстовые поля. Берите её, когда оформляете рамку сами. Это контрол формы: она работает с `[(value)]`, Reactive Forms, template-driven формами и Signal Forms.

Документация MUI: <https://mui.com/material-ui/react-textarea-autosize/>.

## Базовая textarea

Высота следует за текстом. `minRows` — высота пустой textarea.

{{ NgDocActions.demo('TextareaAutosizeBasicDemo') }}

## Минимум и максимум строк

`minRows` и `maxRows` ограничивают рост: после `maxRows` появляется прокрутка.

{{ NgDocActions.demo('TextareaAutosizeMinMaxRowsDemo') }}

## Песочница

{{ NgDocActions.playground('TextareaAutosizePlayground') }}

## Особенности Angular

- **Формы.** Контрол следует `disabled`, `required` и `readonly` формы, ставит `aria-invalid`, когда форма показывает ошибку, и помечается touched при потере фокуса. Подсказки у неё нет: сообщения выводите сами.

{{ NgDocActions.demo('TextareaAutosizeFormsDemo') }}

- MUI держит скрытую вторую textarea, чтобы измерить высоту. У неё `aria-hidden`, поэтому запросы за видимой textarea должны её пропускать.

## Доступность

У голой textarea нет метки. Добавьте `aria-label` или `id`, на который указывает `<label for>`: оба атрибута с host-элемента переходят на textarea.

## API

`MuiTextareaAutosize`. React API: <https://mui.com/material-ui/api/textarea-autosize/>.
