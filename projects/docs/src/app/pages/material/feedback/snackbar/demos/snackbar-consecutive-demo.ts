import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MuiButton, MuiSnackbar } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-snackbar-consecutive-demo',
  imports: [MuiButton, MuiSnackbar],
  template: `
    <mui-button variant="outlined" (click)="push()">
      {{ t({ en: 'Show a message', ru: 'Показать сообщение' }) }}
    </mui-button>
    <p>{{ t({ en: 'Waiting in the queue', ru: 'В очереди' }) }}: {{ queue().length }}</p>
    <mui-snackbar
      [open]="open()"
      [message]="current()"
      [autoHideDuration]="2000"
      (closed)="close($event)"
      [slotProps]="slotProps"
    />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SnackbarConsecutiveDemo {
  protected readonly t = t;
  protected readonly queue = signal<readonly string[]>([]);
  protected readonly open = signal(false);
  protected readonly current = signal('');
  /** `onExited` of the transition slot: the message has left the screen. */
  protected readonly slotProps = { transition: { onExited: () => this.exited() } };
  /** A message is on screen or still leaving it. */
  private active = false;
  private counter = 0;

  protected push(): void {
    this.queue.update((items) => [
      ...items,
      `${t({ en: 'Message', ru: 'Сообщение' })} ${++this.counter}`,
    ]);
    if (!this.active) this.next();
    // The one on screen makes room: the next message opens when it has left.
    else this.open.set(false);
  }

  protected close(reason: string): void {
    if (reason !== 'clickaway') this.open.set(false);
  }

  protected exited(): void {
    this.active = false;
    this.next();
  }

  private next(): void {
    const [first, ...rest] = this.queue();
    if (first === undefined) return;
    this.queue.set(rest);
    this.current.set(first);
    this.active = true;
    this.open.set(true);
  }
}
