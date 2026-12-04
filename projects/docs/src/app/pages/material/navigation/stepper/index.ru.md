Степпер показывает продвижение по последовательности шагов. `mui-stepper` — это `Stepper` из MUI; каждый шаг — `mui-step` с `mui-step-label`, `mui-step-button` (шаг-кнопка) или `mui-step-content` (текст вертикального шага). `mui-mobile-stepper` — компактный вариант с точками, текстом или полосой прогресса; `mui-step-icon` и `mui-step-connector` — части, которые можно переоформить.

Документация MUI: <https://mui.com/material-ui/react-stepper/>.

## Базовый пример

`[activeStep]` — индекс текущего шага: шаги до него считаются завершёнными. Кнопки «Назад» и «Далее» пишете вы.

{{ NgDocActions.demo('StepperBasicDemo') }}

## Нелинейный

С `[nonLinear]` и `mui-step-button` в каждом шаге пользователь может открыть любой шаг; какие шаги `[completed]`, решаете вы.

{{ NgDocActions.demo('StepperNonLinearDemo') }}

## Линейный с необязательными шагами

`mui-step-label` принимает `optional` (строку) для шага, который можно пропустить. Пропущенные шаги степпер не отслеживает: такой шаг вы просто оставляете без `[completed]`.

{{ NgDocActions.demo('StepperLinearDemo') }}

## Альтернативная подпись

`[alternativeLabel]="true"` ставит подписи под иконками шагов.

{{ NgDocActions.demo('StepperAlternativeLabelDemo') }}

## Шаг с ошибкой

`[error]="true"` у `mui-step-label` помечает шаг; сообщение под ним задайте через `optional`.

{{ NgDocActions.demo('StepperErrorDemo') }}

## Вертикальный

`orientation="vertical"` и `mui-step-content` в каждом шаге: содержимое активного шага раскрывается под заголовком.

{{ NgDocActions.demo('StepperVerticalDemo') }}

## Мобильный степпер

`mui-mobile-stepper` принимает `variant` (`dots`, `text`, `progress`), `steps` и `activeStep`. Его кнопки — ReactNode-свойства: передайте их как `<ng-template reactSlot="nextButton">` и `reactSlot="backButton"`.

{{ NgDocActions.demo('StepperMobileDemo') }}

## Оформленный степпер

`mui-step-connector` в степпере заменяет соединитель по умолчанию; оформите его через `sx`.

{{ NgDocActions.demo('StepperCustomizedDemo') }}

## Песочница

{{ NgDocActions.playground('StepperPlayground') }}

## Особенности Angular

- Шаги собирает `mui-stepper`, а заголовок, кнопку и содержимое — их `mui-step` (ADR 0004): MUI передаёт каждому шагу индекс, состояние активности и соединитель. Кладите `mui-step` прямо в `mui-stepper`, а части прямо в `mui-step`; `@for` и `@if` работают. Всё остальное, положенное прямо в них, не отображается.
- `mui-step-connector` в степпере заменяет соединитель по умолчанию.
- `mui-step-button` содержит текст шага (и принимает `icon` и `optional`); `mui-step-label` внутри него не поддерживается — для шагов без клика используйте `mui-step-label` отдельно.
- В примерах пока нет: своих значков, своих соединителей и варианта progress у степпера с оформлением (они работают через входы частей).

## Доступность

Степпер с `mui-step-button` — это список вкладок (`role="tablist"`, шаги `role="tab"`); без них — упорядоченный список. Сообщайте о текущем шаге текстом, а не только цветом.

## API

`MuiStepper`, `MuiStep`, `MuiStepLabel`, `MuiStepButton`, `MuiStepContent`, `MuiStepConnector`, `MuiStepIcon`, `MuiMobileStepper`. React API: <https://mui.com/material-ui/api/stepper/>.
