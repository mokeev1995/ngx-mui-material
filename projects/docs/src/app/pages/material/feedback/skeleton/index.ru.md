Skeleton — серая заглушка в форме содержимого, которое ещё загружается: страница не прыгает, когда содержимое приходит. `mui-skeleton` показывает `Skeleton` из MUI.

Документация MUI: <https://mui.com/material-ui/react-skeleton/>.

## Варианты

`text`, `circular`, `rectangular` и `rounded`. Размер — `width` и `height` или `sx`.

{{ NgDocActions.demo('SkeletonBasicDemo') }}

## Анимация

По умолчанию пульсация. `animation="wave"` пускает по заглушке блик, `[animation]="false"` отключает анимацию.

{{ NgDocActions.demo('SkeletonAnimationsDemo') }}

## Размер по содержимому

Положите настоящее содержимое внутрь — заглушка примет его размер, и вёрстка не сдвинется. `width` (или `height`) задайте для того, что содержимое не определяет.

{{ NgDocActions.demo('SkeletonChildrenDemo') }}

## Не вошло

Разделы «YouTube» и «Facebook» на странице MUI — композиции этих вариантов с `Avatar`, `Box` и `Card`; те же части есть и здесь.

## Карточка видео

Из нескольких скелетонов собирают заглушку карточки: прямоугольник для картинки и строки текста под ним.

{{ NgDocActions.demo('SkeletonYoutubeDemo') }}

## Карточка в стиле соцсети

Карточка с аватаром, заголовком и картинкой. Переключатель меняет скелетон и готовое содержимое.

{{ NgDocActions.demo('SkeletonFacebookDemo') }}

## Песочница

{{ NgDocActions.playground('SkeletonPlayground') }}

## Особенности Angular

- Показывайте заглушку через `@if (loading())` (или `@placeholder` у `@defer`) и заменяйте её содержимым, как в последнем примере.
- Содержимое внутри заглушки невидимо, но измеряется; взаимодействовать с ним нельзя.

## Доступность

Заглушка декоративна. Сообщите пользователю, что идёт загрузка, где-нибудь на странице (живая область или индикатор прогресса).

## API

`MuiSkeleton`. React API: <https://mui.com/material-ui/api/skeleton/>.
