import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import type { ChatAdapter, ChatMessage } from '@mui/x-chat/headless';
import { describeWrapperContract } from '../../../test/contract';
import { settle } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiChatBox } from './chat-box';

/** An adapter that answers every message with "Pong". */
const adapter: ChatAdapter = {
  async sendMessage({ message }) {
    return new ReadableStream({
      start(controller) {
        const id = `${message.id}-reply`;
        controller.enqueue({ type: 'start', messageId: id });
        controller.enqueue({ type: 'text-start', id: 't' });
        controller.enqueue({ type: 'text-delta', id: 't', delta: 'Pong' });
        controller.enqueue({ type: 'text-end', id: 't' });
        controller.enqueue({ type: 'finish', messageId: id });
        controller.close();
      },
    });
  },
};

const hello: ChatMessage = {
  id: 'm1',
  role: 'user',
  parts: [{ type: 'text', text: 'Hello there' }],
};

describeWrapperContract({
  wrapper: MuiChatBox,
  root: '.MuiChatBox-root',
  required: { adapter },
  inputs: {
    variant: ['default', 'compact'],
    density: ['standard', 'comfortable'],
    suggestionsAutoSubmit: [true, false],
  },
});

@Component({
  imports: [MuiChatBox],
  template: `
    <mui-chat-box
      [adapter]="adapter"
      [(messages)]="messages"
      [(composerValue)]="draft"
      (messagesChange)="changes.push($event)"
      (finish)="finished.push($event)"
    />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class ChatHost {
  readonly adapter = adapter;
  readonly messages = signal<ChatMessage[]>([hello]);
  readonly draft = signal('');
  readonly changes: unknown[] = [];
  readonly finished: unknown[] = [];
}

describe('MuiChatBox', () => {
  it('shows the given messages', async () => {
    const { el } = await renderHost(ChatHost);
    await settle();
    expect(el.textContent).toContain('Hello there');
  });

  it('follows [(composerValue)]', async () => {
    const { host, el, fixture } = await renderHost(ChatHost);
    await settle();
    host.draft.set('Draft text');
    fixture.detectChanges();
    await settle();
    expect(el.querySelector('textarea')?.value).toBe('Draft text');
  });

  it('sends a typed message and shows the reply', async () => {
    const { host, el, fixture } = await renderHost(ChatHost);
    await settle();
    host.draft.set('Ping');
    fixture.detectChanges();
    await settle();
    el.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(10);
    expect(el.textContent).toContain('Pong');
    expect(host.changes.length).toBeGreaterThan(0);
    expect(host.finished.length).toBe(1);
  });
});
