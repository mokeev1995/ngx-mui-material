`mui-event-calendar` — планировщик с видами «день», «неделя», «месяц» и «повестка», перетаскиванием, изменением размера, диалогом события и фильтром по ресурсам. Импорт — из `ngx-mui-material/x-scheduler`.

> Планировщик у MUI пока в бете (`@mui/x-scheduler` 9 beta): его API ещё может меняться, а вместе с ним и эта обёртка. Peer-зависимость — `^9.0.0-beta.17`.

Документация MUI: <https://mui.com/x/react-scheduler/event-calendar/>.

## Базовое использование

`events` — массив объектов с `id`, `title`, `start` и `end` (объекты `Date`). Календарю нужна высота: задайте её CSS или через `sx`. `visibleDate` задаёт день, который показан.

{{ NgDocActions.demo('EventCalendarBasicDemo') }}

## Виды

`views` перечисляет виды в переключателе, а `[(view)]` — текущий: `day`, `week`, `month` или `agenda`.

{{ NgDocActions.demo('EventCalendarViewsDemo') }}

## События

Перетащите событие, чтобы сдвинуть его, потяните за край, чтобы изменить длительность, щёлкните по пустому слоту, чтобы создать новое. Каждое изменение приходит из `(eventsChange)` новым массивом. Задайте `events`, чтобы управлять данными, как в демо; без него календарь хранит список сам.

{{ NgDocActions.demo('EventCalendarEventsDemo') }}

## Ресурсы

`resources` группирует события по владельцам: у каждого есть `id`, `title` и `eventColor`, а событие ссылается на него через `resource`. В боковой панели ресурс можно скрыть.

{{ NgDocActions.demo('EventCalendarResourcesDemo') }}

## Только чтение

`readOnly` отключает создание, перенос и редактирование. `areEventsDraggable`, `areEventsResizable` и `eventCreation` включают возможности по одной.

{{ NgDocActions.demo('EventCalendarReadOnlyDemo') }}

## Локализация

`dateLocale` задаёт язык дат, а `localeText` — тексты интерфейса. Готовые переводы лежат в `@mui/x-scheduler/locales`.

{{ NgDocActions.demo('EventCalendarLocalizationDemo') }}

## Часовые пояса

`displayTimezone` задаёт пояс, в котором календарь показывает события. Даты событий остаются такими, как хранятся: смена пояса сдвигает события на сетке, а не в данных.

## Редакции

Обёртка покрывает общедоступный пакет `@mui/x-scheduler`. Возможности из платных пакетов Pro и Premium в ngx-mui-material не входят.

## API ref

`injectEventCalendarApiRef()` возвращает `{ apiRef, ready }`. Передайте `apiRef` в `[apiRef]` и читайте `apiRef.current`, когда `ready()` равен `true`. У API календаря пока один метод: `setVisibleDate`.

{{ NgDocActions.demo('EventCalendarApiRefDemo') }}

## API

Входы состояния (`events`, `view`, `visibleDate`, `visibleResources`, `collapsedResources`, `preferences`) работают как в остальных обёртках MUI X: свяжите `[(имя)]`, чтобы управлять ими, или не задавайте, и календарь хранит состояние сам. Пропсы `default…` для этого не нужны.

{{ NgDocActions.playground('EventCalendarPlayground') }}
