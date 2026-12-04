`mui-chat-box` — готовый чат: список сообщений, поле ввода с вложениями, необязательный список бесед и подсказки запросов. С сервером он общается через один объект — **адаптер**. Импорт — из `ngx-mui-material/x-chat`.

> Чат у MUI пока экспериментальный (`@mui/x-chat` 9 alpha): его API ещё может меняться, а вместе с ним и эта обёртка. Peer-зависимость — `^9.0.0-alpha.23`.

Документация MUI: <https://mui.com/x/react-chat/>.

## Базовое использование

`adapter` — единственный обязательный вход. Его метод `sendMessage()` получает новое сообщение и возвращает поток фрагментов (`start`, `text-delta`, `finish`…), поэтому ответ может появляться по словам. Демо-адаптер ниже выдаёт заготовленный ответ и не требует сервера. `initialMessages` заполняет беседу, `currentUser` говорит чату, какие сообщения ваши. Высоту чату задайте через CSS.

{{ NgDocActions.demo('ChatBoxBasicDemo') }}

## Беседы

`features.conversationList` показывает список бесед. Его отдаёт адаптер через `listConversations()`, а историю каждой беседы — через `listMessages()`. `[(activeConversationId)]` — открытая беседа.

{{ NgDocActions.demo('ChatBoxConversationsDemo') }}

## Управляемое состояние

`messages`, `conversations`, `activeConversationId` и `composerValue` — входы состояния. Привяжите `[(name)]`, чтобы хранить данные в своих сигналах; не задавайте вход — и чат ведёт его сам (`initialMessages`, `initialConversations`, `initialActiveConversationId` и `initialComposerValue` задают начальное значение).

{{ NgDocActions.demo('ChatBoxControlledDemo') }}

## Внешний вид

`variant` — `default` (аватары и пузырь у каждого сообщения) или `compact` (список как в мессенджере); `density` задаёт отступы. `features` включает и выключает части: `conversationHeader`, `attachments`, `helperText`, `scrollToBottom`, `dateDivider`, `unreadMarker` и другие. `slots` и `slotProps` заменяют или настраивают любую внутреннюю часть.

{{ NgDocActions.demo('ChatBoxAppearanceDemo') }}

## Подсказки

`suggestions` — список запросов для пустой беседы. Щелчок кладёт текст в поле ввода, а с `suggestionsAutoSubmit` сразу отправляет его.

{{ NgDocActions.demo('ChatBoxSuggestionsDemo') }}

## Локализация

`localeText` заменяет любой текст интерфейса, остальное остаётся английским. В `@mui/x-chat/locales` есть готовый набор `enUS`, от которого удобно отталкиваться.

{{ NgDocActions.demo('ChatBoxLocalizationDemo') }}

## Обзор и компоненты

`mui-chat-box` объединяет части чата: список бесед, список сообщений, поле ввода с вложениями и подсказки. `features`, `variant`, `density` и `layoutMode` выбирают, какие части показывать и как их раскладывать; отдельные части — это API строительных блоков, который ngx-mui-material пока не оборачивает.

## Состав пакета

`@mui/x-chat` экспортирует `ChatBox` (обёрнут как `mui-chat-box`) и строительные блоки: `ChatConversation`, `ChatConversationList`, `ChatMessageList`, `ChatMessage`, `ChatMessageError`, `ChatMessageSkeleton`, `ChatMessageSources`, `ChatComposer`, `ChatSuggestions`, `ChatConfirmation`, `ChatCodeBlock` и `ChatIndicators`. Пока обёрнут только `ChatBox`; остальное, как и headless-хуки и селекторы, нужно для сборки собственного чата и пока недоступно как компоненты Angular.

## Доступность

Список сообщений — живая область, поэтому новые ответы озвучиваются; поле ввода подписано, кнопка отправки доступна с клавиатуры. Переведите подписи через `localeText`, чтобы доступные имена совпадали с языком страницы.

## Обработка ошибок

Если адаптер падает, сообщение показывает состояние ошибки с повтором, а `(errored)` срабатывает с ошибкой. Остановленный ответ тоже вызывает `(finish)`, так что один обработчик сбрасывает интерфейс в обоих случаях.

## Оформление

`variant` и `density` меняют вид, `sx` и `slotProps` оформляют части, а `slots` заменяет компоненты, которые их рисуют. `getMessageAuthorDisplayName`, `getMessageAuthorAvatarUrl` и `roleDisplayNames` определяют, как называются авторы и какие у них аватары.

## Продвинутое

Поведение настраивают `features` и `streamFlushInterval`; `initialConversations`, `initialMessages` и управляемые модели поддерживают несколько бесед; `storeClass` заменяет хранилище состояния. Хуки и селекторы headless-пакета — строительные блоки, которые не обёрнуты.

## События

`(finish)` срабатывает, когда ответ закончился (в том числе остановлен или с ошибкой), `(errored)` — при ошибке, `(toolCall)` — когда ассистент вызывает инструмент, `(data)` — для частей с данными. `(messagesChange)`, `(conversationsChange)`, `(composerValueChange)` и `(activeConversationIdChange)` сообщают об изменении состояния.

{{ NgDocActions.demo('ChatBoxEventsDemo') }}

## Бэкенд

Чат общается с сервером через вход `adapter`: он отправляет переписку и возвращает ответ целиком или потоком. Транспорт остаётся за пределами Angular, поэтому внутри адаптера подойдёт любой HTTP-клиент или источник SSE.

## API

Обёртка монтирует `ChatBox`. Строительные блоки пакета (`ChatMessageList`, `ChatComposer`, headless-хуки и селекторы) пока не обёрнуты.

{{ NgDocActions.playground('ChatBoxPlayground') }}
