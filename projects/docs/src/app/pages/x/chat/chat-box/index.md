`mui-chat-box` is a complete chat surface: a message list, a composer with attachments, an optional conversation list and prompt suggestions. It talks to your backend through one object, the **adapter**. Import it from `ngx-mui-material/x-chat`.

> Chat is experimental upstream (`@mui/x-chat` 9 alpha): its API may still change, and so may this wrapper. The peer dependency is `^9.0.0-alpha.23`.

MUI documentation: <https://mui.com/x/react-chat/>.

## Basic usage

`adapter` is the only required input. Its `sendMessage()` receives the new message and returns a stream of chunks (`start`, `text-delta`, `finish`…), so an answer can appear word by word. The demo adapter below streams a canned reply and needs no server. `initialMessages` fills the thread, `currentUser` tells the chat which messages are yours. Give the chat a height with CSS.

{{ NgDocActions.demo('ChatBoxBasicDemo') }}

## Conversations

`features.conversationList` shows the list of conversations. The adapter provides it with `listConversations()` and the history of each one with `listMessages()`. `[(activeConversationId)]` is the open conversation.

{{ NgDocActions.demo('ChatBoxConversationsDemo') }}

## Controlled state

`messages`, `conversations`, `activeConversationId` and `composerValue` are state inputs. Bind `[(name)]` to keep the data in your own signals; leave one unset and the chat keeps it itself (`initialMessages`, `initialConversations`, `initialActiveConversationId` and `initialComposerValue` set the starting value).

{{ NgDocActions.demo('ChatBoxControlledDemo') }}

## Appearance

`variant` is `default` (avatars and a bubble per message) or `compact` (a messenger-like list); `density` sets the spacing. `features` switches parts on and off: `conversationHeader`, `attachments`, `helperText`, `scrollToBottom`, `dateDivider`, `unreadMarker` and more. `slots` and `slotProps` replace or tune any inner part.

{{ NgDocActions.demo('ChatBoxAppearanceDemo') }}

## Suggestions

`suggestions` lists prompts for an empty thread. A click puts the text into the composer, or sends it at once with `suggestionsAutoSubmit`.

{{ NgDocActions.demo('ChatBoxSuggestionsDemo') }}

## Localization

`localeText` replaces any text of the interface; the rest stays English. `@mui/x-chat/locales` has the ready-made `enUS` set to start from.

{{ NgDocActions.demo('ChatBoxLocalizationDemo') }}

## Overview and components

`mui-chat-box` bundles the pieces of a chat: the conversation list, the message list, the composer with attachments and the suggestions. `features`, `variant`, `density` and `layoutMode` choose which pieces appear and how they are laid out; the individual pieces are a building-blocks API that ngx-mui-material does not wrap yet.

## Package inventory

`@mui/x-chat` exports `ChatBox` (wrapped as `mui-chat-box`) and its building blocks: `ChatConversation`, `ChatConversationList`, `ChatMessageList`, `ChatMessage`, `ChatMessageError`, `ChatMessageSkeleton`, `ChatMessageSources`, `ChatComposer`, `ChatSuggestions`, `ChatConfirmation`, `ChatCodeBlock` and `ChatIndicators`. Only `ChatBox` is wrapped so far; the rest, with the headless hooks and selectors, are for building your own chat and are not available as Angular components yet.

## Accessibility

The message list is a live region, so new replies are announced; the composer is a labelled text field with a send button reachable by keyboard. Translate the labels through `localeText` so the accessible names follow the page language.

## Error handling

If the adapter fails, the failed message shows an error state with a retry action and `(errored)` fires with the error. A stopped reply still fires `(finish)`, so one handler can reset the interface for both cases.

## Customization

`variant` and `density` change the look, `sx` and `slotProps` style the parts, and `slots` swaps the components that draw them. `getMessageAuthorDisplayName`, `getMessageAuthorAvatarUrl` and `roleDisplayNames` decide how authors are named and pictured.

## Advanced

Behavior is tuned through `features` and `streamFlushInterval`; `initialConversations`, `initialMessages` and the controlled models support several conversations; `storeClass` replaces the state store. The hooks and selectors of the headless package are building blocks that are not wrapped.

## Events

`(finish)` fires when a reply ends (also when it was stopped or failed), `(errored)` on an error, `(toolCall)` when the assistant calls a tool and `(data)` for data parts. `(messagesChange)`, `(conversationsChange)`, `(composerValueChange)` and `(activeConversationIdChange)` report state changes.

{{ NgDocActions.demo('ChatBoxEventsDemo') }}

## Backend

The box talks to your server through the `adapter` input: it sends the conversation and returns the reply, as one value or as a stream. The wrapper keeps the transport out of Angular, so use any HTTP client or SSE source inside the adapter.

## API

The wrapper mounts `ChatBox`. The building blocks of the package (`ChatMessageList`, `ChatComposer`, the headless hooks and selectors) are not wrapped yet.

{{ NgDocActions.playground('ChatBoxPlayground') }}
