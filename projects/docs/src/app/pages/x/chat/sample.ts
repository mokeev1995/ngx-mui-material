import type { ChatAdapter, ChatConversation, ChatMessage, ChatUser } from '@mui/x-chat/headless';

/** The people of the Chat demos. */
export const ME: ChatUser = { id: 'me', displayName: 'You', role: 'user' };
const ASSISTANT: ChatUser = { id: 'bot', displayName: 'Assistant', role: 'assistant' };

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** The text the demo assistant answers with. */
function replyTo(text: string): string {
  return `You said: “${text}”. I am a demo assistant that streams its answer word by word, so you can watch how the chat shows a message that is still being written.`;
}

/** The text of a message, whatever its parts are. */
function textOf(message: ChatMessage): string {
  return message.parts.map((part) => (part.type === 'text' ? part.text : '')).join('');
}

/** An adapter that streams {@link replyTo} word by word, without any server. */
export function createDemoAdapter(options: { fail?: (text: string) => boolean } = {}): ChatAdapter {
  return {
    async sendMessage({ message, signal }) {
      const text = textOf(message);
      const reply = replyTo(text);
      if (options.fail?.(text)) throw new Error('The demo server is not reachable.');
      return new ReadableStream({
        async start(controller) {
          const id = `${message.id}-reply`;
          controller.enqueue({ type: 'start', messageId: id, author: ASSISTANT });
          controller.enqueue({ type: 'text-start', id: 'text' });
          for (const word of reply.split(' ')) {
            if (signal.aborted) break;
            await wait(40);
            controller.enqueue({ type: 'text-delta', id: 'text', delta: `${word} ` });
          }
          controller.enqueue({ type: 'text-end', id: 'text' });
          controller.enqueue({ type: 'finish', messageId: id });
          controller.close();
        },
      });
    },
  };
}

/** A few finished messages to start a demo with. */
export function makeMessages(conversationId?: string): ChatMessage[] {
  return [
    {
      id: `${conversationId ?? 'c'}-1`,
      conversationId,
      role: 'user',
      author: ME,
      status: 'sent',
      parts: [{ type: 'text', text: 'What can this chat do?' }],
    },
    {
      id: `${conversationId ?? 'c'}-2`,
      conversationId,
      role: 'assistant',
      author: ASSISTANT,
      status: 'sent',
      parts: [
        {
          type: 'text',
          text: 'It shows messages, streams answers, keeps drafts and attachments, and lists conversations.',
        },
      ],
    },
  ];
}

/** Conversations with their messages, for the conversation list demo. */
const CONVERSATIONS: ChatConversation[] = [
  { id: 'trip', title: 'Trip to Lisbon', subtitle: '2 messages', participants: [ME, ASSISTANT] },
  { id: 'recipes', title: 'Dinner ideas', subtitle: '2 messages', participants: [ME, ASSISTANT] },
  { id: 'work', title: 'Release notes', subtitle: '2 messages', participants: [ME, ASSISTANT] },
];

/** The demo adapter plus the conversation list and the history of each conversation. */
export function createConversationsAdapter(): ChatAdapter {
  const base = createDemoAdapter();
  return {
    ...base,
    async listConversations() {
      return { conversations: CONVERSATIONS };
    },
    async listMessages({ conversationId }) {
      return { messages: makeMessages(conversationId) };
    },
  };
}
