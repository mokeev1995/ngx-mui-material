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

## События

`(finish)` срабатывает, когда ответ закончился (в том числе остановлен или с ошибкой), `(errored)` — при ошибке, `(toolCall)` — когда ассистент вызывает инструмент, `(data)` — для частей с данными. `(messagesChange)`, `(conversationsChange)`, `(composerValueChange)` и `(activeConversationIdChange)` сообщают об изменении состояния.

{{ NgDocActions.demo('ChatBoxEventsDemo') }}

## Бэкенд

Чат общается с сервером через вход `adapter`: он отправляет переписку и возвращает ответ целиком или потоком. Транспорт остаётся за пределами Angular, поэтому внутри адаптера подойдёт любой HTTP-клиент или источник SSE.

## API

Обёртка монтирует `ChatBox`. Строительные блоки пакета (`ChatMessageList`, `ChatComposer`, headless-хуки и селекторы) пока не обёрнуты.

{{ NgDocActions.playground('ChatBoxPlayground') }}
