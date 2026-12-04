import { ChangeDetectionStrategy, Component, input, output, type InputSignal } from '@angular/core';
import { ChatBox, type ChatBoxProps } from '@mui/x-chat';
import { MUI_DOM_ATTRIBUTES } from 'ngx-mui-material';
import { injectReactComponent, type ReactBridgeRef } from 'ngx-react-interop';

/**
 * The renderers of message parts by part type: a named interface, because the docs playground
 * cannot print the expanded type (it has quoted keys such as `"dynamic-tool"`).
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface MuiChatPartRenderers extends NonNullable<ChatBoxProps['partRenderers']> {}

/**
 * MUI `ChatBox`.
 *
 * @see https://mui.com/x/react-chat/
 *
 * @muiExclude children — ChatBox renders its own thread, composer and conversation list
 */
@Component({
  selector: 'mui-chat-box',
  template: '',
  host: { style: 'display: contents' },
  hostDirectives: [MUI_DOM_ATTRIBUTES],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MuiChatBox {
  /** MUI `activeConversationId` prop. */
  readonly activeConversationId: InputSignal<ChatBoxProps['activeConversationId']> =
    input<ChatBoxProps['activeConversationId']>();
  /** MUI `adapter` prop. */
  readonly adapter = input.required<ChatBoxProps['adapter']>();
  /** MUI `classes` prop. */
  readonly classes = input<ChatBoxProps['classes']>();
  /** MUI `className` prop. */
  readonly className = input<ChatBoxProps['className']>();
  /** MUI `composerValue` prop. */
  readonly composerValue: InputSignal<ChatBoxProps['composerValue']> =
    input<ChatBoxProps['composerValue']>();
  /** MUI `conversations` prop. */
  readonly conversations: InputSignal<ChatBoxProps['conversations']> =
    input<ChatBoxProps['conversations']>();
  /** MUI `currentUser` prop. */
  readonly currentUser = input<ChatBoxProps['currentUser']>();
  /** MUI `density` prop. */
  readonly density = input<ChatBoxProps['density']>();
  /** MUI `features` prop. */
  readonly features = input<ChatBoxProps['features']>();
  /** MUI `getMessageAuthorAvatarUrl` prop. */
  readonly getMessageAuthorAvatarUrl = input<ChatBoxProps['getMessageAuthorAvatarUrl']>();
  /** MUI `getMessageAuthorDisplayName` prop. */
  readonly getMessageAuthorDisplayName = input<ChatBoxProps['getMessageAuthorDisplayName']>();
  /** MUI `getMessageAuthorId` prop. */
  readonly getMessageAuthorId = input<ChatBoxProps['getMessageAuthorId']>();
  /** MUI `initialActiveConversationId` prop. */
  readonly initialActiveConversationId = input<ChatBoxProps['initialActiveConversationId']>();
  /** MUI `initialComposerValue` prop. */
  readonly initialComposerValue = input<ChatBoxProps['initialComposerValue']>();
  /** MUI `initialConversations` prop. */
  readonly initialConversations = input<ChatBoxProps['initialConversations']>();
  /** MUI `initialMessages` prop. */
  readonly initialMessages = input<ChatBoxProps['initialMessages']>();
  /** MUI `layoutMode` prop. */
  readonly layoutMode = input<ChatBoxProps['layoutMode']>();
  /** MUI `layoutModeBreakpoints` prop. */
  readonly layoutModeBreakpoints = input<ChatBoxProps['layoutModeBreakpoints']>();
  /** MUI `localeText` prop. */
  readonly localeText = input<ChatBoxProps['localeText']>();
  /** MUI `members` prop. */
  readonly members = input<ChatBoxProps['members']>();
  /** MUI `messages` prop. */
  readonly messages: InputSignal<ChatBoxProps['messages']> = input<ChatBoxProps['messages']>();
  /** MUI `partRenderers` prop. */
  readonly partRenderers: InputSignal<MuiChatPartRenderers | undefined> =
    input<MuiChatPartRenderers>();
  /** MUI `roleDisplayNames` prop. */
  readonly roleDisplayNames = input<ChatBoxProps['roleDisplayNames']>();
  /** MUI `slotProps` prop. */
  readonly slotProps = input<ChatBoxProps['slotProps']>();
  /** MUI `slots` prop. */
  readonly slots = input<ChatBoxProps['slots']>();
  /** MUI `storeClass` prop. */
  readonly storeClass = input<ChatBoxProps['storeClass']>();
  /** MUI `streamFlushInterval` prop. */
  readonly streamFlushInterval = input<ChatBoxProps['streamFlushInterval']>();
  /** MUI `suggestions` prop. */
  readonly suggestions = input<ChatBoxProps['suggestions']>();
  /** MUI `suggestionsAutoSubmit` prop. */
  readonly suggestionsAutoSubmit = input<ChatBoxProps['suggestionsAutoSubmit']>();
  /** MUI `sx` prop. */
  readonly sx = input<ChatBoxProps['sx']>();
  /** MUI `variant` prop. */
  readonly variant = input<ChatBoxProps['variant']>();
  /** MUI `onActiveConversationChange`. */
  readonly activeConversationIdChange =
    output<Parameters<NonNullable<ChatBoxProps['onActiveConversationChange']>>[0]>();
  /** MUI `onComposerValueChange`. */
  readonly composerValueChange =
    output<Parameters<NonNullable<ChatBoxProps['onComposerValueChange']>>[0]>();
  /** MUI `onConversationsChange`. */
  readonly conversationsChange =
    output<Parameters<NonNullable<ChatBoxProps['onConversationsChange']>>[0]>();
  /** MUI `onData`. */
  readonly data = output<Parameters<NonNullable<ChatBoxProps['onData']>>[0]>();
  /** MUI `onError`. */
  readonly errored = output<Parameters<NonNullable<ChatBoxProps['onError']>>[0]>();
  /** MUI `onFinish`. */
  readonly finish = output<Parameters<NonNullable<ChatBoxProps['onFinish']>>[0]>();
  /** MUI `onMessagesChange`. */
  readonly messagesChange = output<Parameters<NonNullable<ChatBoxProps['onMessagesChange']>>[0]>();
  /** MUI `onToolCall`. */
  readonly toolCall = output<Parameters<NonNullable<ChatBoxProps['onToolCall']>>[0]>();

  readonly react: ReactBridgeRef<typeof ChatBox> = injectReactComponent(ChatBox, {
    outputs: {
      activeConversationIdChange: 'onActiveConversationChange',
      errored: 'onError',
    },
  });
}
