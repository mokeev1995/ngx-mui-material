import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import { MuiButton } from 'ngx-mui-material/material';
import { MuiFormControlBinding, injectMuiFieldState, provideMuiValueHost } from 'ngx-mui-material';

/**
 * A custom form control: two lists, click an item to move it. Any component becomes a form
 * control the way the library's own do: the `MuiFormControlBinding` host directive, a
 * `provideMuiValueHost` provider and a `value` model (plus the Signal Forms contract inputs).
 */
@Component({
  imports: [MuiButton],
  selector: 'docs-transfer-list',
  hostDirectives: [MuiFormControlBinding],
  providers: [provideMuiValueHost(() => TransferList)],
  template: `
    <div class="side" data-list="available">
      @for (item of available(); track item) {
        <mui-button
          variant="outlined"
          size="small"
          [disabled]="isDisabled()"
          (click)="move(item, true)"
          >{{ item }}</mui-button
        >
      }
    </div>
    <div class="side" data-list="chosen">
      @for (item of value(); track item) {
        <mui-button
          variant="contained"
          size="small"
          [disabled]="isDisabled()"
          (click)="move(item, false)"
          >{{ item }}</mui-button
        >
      }
    </div>
  `,
  styles: `
    :host {
      display: flex;
      gap: 16px;
    }
    .side {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: 8px;
      min-width: 140px;
      min-height: 48px;
      padding: 8px;
      border: 1px dashed currentcolor;
      border-radius: 4px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TransferList implements FormValueControl<string[]> {
  /** All the items that can be chosen. */
  readonly options = input<readonly string[]>([]);
  /** The chosen items, in the order they were chosen. */
  readonly value = model<string[]>([]);

  // Signal Forms contract (set by [formField]; the binding fills it for the other two libraries).
  readonly disabled = input(false);
  readonly readonly = input(false);
  readonly touched = input(false);
  readonly dirty = input(false);
  readonly invalid = input(false);
  readonly pending = input(false);
  readonly required = input(false);
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly touch = output();

  private readonly field = injectMuiFieldState(this);

  protected available(): string[] {
    const chosen = new Set(this.value());
    return this.options().filter((item) => !chosen.has(item));
  }

  protected isDisabled(): boolean {
    return this.field.disabled() || this.field.readonly();
  }

  protected move(item: string, toChosen: boolean): void {
    this.value.update((chosen) =>
      toChosen ? [...chosen, item] : chosen.filter((entry) => entry !== item),
    );
    this.touch.emit();
  }
}
