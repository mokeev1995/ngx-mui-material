`mui-accordion` показывает заголовок и по клику раскрывает панель с содержимым. Это обёртка над MUI `Accordion`.

MUI документация: <https://mui.com/material-ui/react-accordion/>.

## Базовая панель

`mui-accordion` содержит `mui-accordion-summary` (всегда первым) и `mui-accordion-details`. `[expanded]` открывает панель, `[disabled]` блокирует.

{{ NgDocActions.demo('AccordionBasicDemo') }}

## Иконка раскрытия

Положите иконку в `<ng-template #expandIcon>` внутри заголовка; MUI поворачивает её при открытии.

{{ NgDocActions.demo('AccordionExpandIconDemo') }}

## Управляемая панель

`[(expanded)]` — модель. Здесь один сигнал хранит открытую панель, поэтому открытие одной закрывает остальные.

{{ NgDocActions.demo('AccordionControlledDemo') }}

## Действия

`mui-accordion-actions` добавляет ряд кнопок под содержимым.

{{ NgDocActions.demo('AccordionActionsDemo') }}

## Варианты

`variant="outlined"`, `square` и `disableGutters` меняют вид панели.

{{ NgDocActions.demo('AccordionVariantsDemo') }}

## Оформление

Панель оформляют через `sx` и классы MUI (`.MuiAccordionSummary-root`, `.Mui-expanded`).

{{ NgDocActions.demo('AccordionCustomizationDemo') }}

## Анимация

`slots.transition` заменяет стандартное сворачивание; `slotProps.transition` задаёт его время.

{{ NgDocActions.demo('AccordionTransitionDemo') }}

## Песочница

{{ NgDocActions.playground('AccordionPlayground') }}

## Особенности Angular

- MUI берёт первый child `Accordion` как заголовок, а остальное кладёт в сворачиваемую область, поэтому аккордеон сам рендерит свои `mui-accordion-summary`, `-details` и `-actions` (ADR 0004). Прямо в `mui-accordion` больше ничего класть нельзя.
- `expandIcon` — это `<ng-template #expandIcon>` в заголовке (или строка).
- `[(expanded)]` — модель; чтобы отклонить изменение, верните значение обратно.

## Доступность

Заголовок — кнопка с `aria-expanded`, панель — область, связанная с ним. Задайте заголовку `id` и `aria-controls`, если на него ссылаются со страницы.

## API

`MuiAccordion`, `MuiAccordionSummary`, `MuiAccordionDetails`, `MuiAccordionActions`. API React: <https://mui.com/material-ui/api/accordion/>.
