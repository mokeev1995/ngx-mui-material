Слайдеры позволяют выбрать число или диапазон, двигая ползунок. `mui-slider` рисует `Slider` из Material UI как контрол формы: `[(value)]` хранит число (или массив для диапазона), а `formControlName`, `ngModel` и `[formField]` связывают его с формой. `(changeCommitted)` срабатывает, когда пользователь отпустил ползунок.

Документация MUI: <https://mui.com/material-ui/react-slider/>.

## Непрерывные слайдеры

`[(value)]` — число, на котором стоит ползунок. `min`, `max` и `step` по умолчанию 0, 100 и 1. Всегда задавайте слайдеру `aria-label` (или `aria-labelledby`): он попадает на нативный range input.

{{ NgDocActions.demo('SliderContinuousDemo') }}

## Размеры

`size` — `medium` (по умолчанию) или `small`.

{{ NgDocActions.demo('SliderSizesDemo') }}

## Дискретные слайдеры

`step` задаёт шаг, `marks` показывает шаги засечками, а `valueLabelDisplay="auto"` показывает значение над ползунком, пока им пользуются.

{{ NgDocActions.demo('SliderDiscreteDemo') }}

## Свои засечки

`marks` принимает и массив `{ value, label }`. Если `step` равен `null`, ползунок останавливается только на засечках.

{{ NgDocActions.demo('SliderCustomMarksDemo') }}

## Диапазон

Массив в качестве значения даёт слайдер с несколькими ползунками. `disableSwap` не даёт ползункам обгонять друг друга.

{{ NgDocActions.demo('SliderRangeDemo') }}

## Вертикальный

`orientation="vertical"` поворачивает слайдер; задайте контейнеру высоту.

{{ NgDocActions.demo('SliderVerticalDemo') }}

## Дорожка и цвет

`track` — `normal`, `inverted` или `false`; `color` принимает цвет темы.

{{ NgDocActions.demo('SliderTrackDemo') }}

## Метка всегда видна

`valueLabelDisplay="on"` не прячет метку со значением.

{{ NgDocActions.demo('SliderLabelAlwaysDemo') }}

## С полем ввода

Слайдер и поле пишут в один сигнал. Оба ограничивают значение диапазоном слайдера.

{{ NgDocActions.demo('SliderInputFieldDemo') }}

## Минимальное расстояние

Слайдер-диапазон, у которого бегунки не сближаются меньше заданного расстояния. Модель `value` принимает новое значение сразу, поэтому обработчик возвращает исправленное.

{{ NgDocActions.demo('SliderMinimumDistanceDemo') }}

## Нелинейная шкала

`scale` переводит положение бегунка в значение, `valueLabelFormat` форматирует его для метки.

{{ NgDocActions.demo('SliderNonLinearScaleDemo') }}

## В формах

`mui-slider` — контрол формы: `[formField]`, `formControlName` или `ngModel`. Он считается затронутым, когда теряет фокус. Здесь Signal Forms с правилом `min`.

{{ NgDocActions.demo('SliderFormsDemo') }}
