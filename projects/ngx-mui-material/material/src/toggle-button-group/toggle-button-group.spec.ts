import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import { flush } from '../../../test/act';
import { describeWrapperContract } from '../../../test/contract';
import { describeFormControlContract } from '../../../test/forms-contract';
import { renderHost } from '../../../test/render';
import { MuiToggleButton } from '../toggle-button/toggle-button';
import { MuiToggleButtonGroup } from './toggle-button-group';

describeWrapperContract({
  wrapper: MuiToggleButtonGroup,
  root: '.MuiToggleButtonGroup-root',
  inputs: {
    exclusive: [false, true],
    orientation: ['horizontal', 'vertical'],
    size: ['small', 'large'],
    color: ['standard', 'primary'],
  },
  content: 'Content',
});

type Value = string | null;
const values: [Value, Value] = ['left', 'right'];

@Component({
  imports: [MuiToggleButtonGroup, MuiToggleButton],
  template: `<mui-toggle-button-group [exclusive]="true" [(value)]="value">
    <mui-toggle-button value="left">L</mui-toggle-button>
    <mui-toggle-button value="center">C</mui-toggle-button>
    <mui-toggle-button value="right">R</mui-toggle-button>
  </mui-toggle-button-group>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly value = signal<Value>(values[0]);
}
@Component({
  imports: [MuiToggleButtonGroup, MuiToggleButton, ReactiveFormsModule],
  template: `<mui-toggle-button-group [exclusive]="true" [formControl]="control">
    <mui-toggle-button value="left">L</mui-toggle-button>
    <mui-toggle-button value="center">C</mui-toggle-button>
    <mui-toggle-button value="right">R</mui-toggle-button>
  </mui-toggle-button-group>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly control = new FormControl<Value>(values[0], { validators: Validators.required });
}
@Component({
  imports: [MuiToggleButtonGroup, MuiToggleButton, FormsModule],
  template: `<mui-toggle-button-group [exclusive]="true" [(ngModel)]="value" name="value">
    <mui-toggle-button value="left">L</mui-toggle-button>
    <mui-toggle-button value="center">C</mui-toggle-button>
    <mui-toggle-button value="right">R</mui-toggle-button>
  </mui-toggle-button-group>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  value: Value = values[0];
}
@Component({
  imports: [MuiToggleButtonGroup, MuiToggleButton, FormField],
  template: `<mui-toggle-button-group [exclusive]="true" [formField]="form.field">
    <mui-toggle-button value="left">L</mui-toggle-button>
    <mui-toggle-button value="center">C</mui-toggle-button>
    <mui-toggle-button value="right">R</mui-toggle-button>
  </mui-toggle-button-group>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SignalForms {
  readonly model = signal<{ field: Value }>({ field: values[0] });
  readonly form = form(this.model, (path) => required(path.field));
}

const toggles = (el: HTMLElement) => [
  ...el.querySelectorAll<HTMLButtonElement>('.MuiToggleButton-root'),
];
const button = (el: HTMLElement, value: string) =>
  toggles(el).find((b) => b.value === value) as HTMLButtonElement;

describeFormControlContract<Value>({
  name: 'MuiToggleButtonGroup',
  hosts: { plain: Plain, reactive: Reactive, ngModel: NgModel, signalForms: SignalForms },
  values,
  empty: null,
  read: (el) => toggles(el).find((b) => b.getAttribute('aria-pressed') === 'true')?.value ?? null,
  write: (el, value) => button(el, value as string).click(),
  blur: (el) => {
    const first = toggles(el)[0] as HTMLButtonElement;
    first.focus();
    first.blur();
  },
  isDisabled: (el) => toggles(el).every((b) => b.disabled),
});

@Component({
  imports: [MuiToggleButtonGroup, MuiToggleButton],
  template: `
    <mui-toggle-button-group [(value)]="formats" aria-label="Formats">
      @for (format of available(); track format) {
        <mui-toggle-button [value]="format">{{ format }}</mui-toggle-button>
      }
    </mui-toggle-button-group>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Multiple {
  readonly available = signal(['bold', 'italic', 'underlined']);
  readonly formats = signal<string[]>(['bold']);
}

@Component({
  imports: [MuiToggleButtonGroup, MuiToggleButton],
  template: `
    <mui-toggle-button-group
      #group
      [exclusive]="true"
      [value]="view()"
      (valueChange)="$event === null ? group.value.set(view()) : view.set($event)"
    >
      <mui-toggle-button value="list">List</mui-toggle-button>
      <mui-toggle-button value="grid">Grid</mui-toggle-button>
    </mui-toggle-button-group>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Enforced {
  readonly view = signal('list');
}

@Component({
  imports: [MuiToggleButtonGroup, MuiToggleButton, ReactiveFormsModule],
  template: `
    <mui-toggle-button-group [exclusive]="true" [formControl]="control" [readonly]="readonly()">
      <mui-toggle-button value="left">L</mui-toggle-button>
      <mui-toggle-button value="right">R</mui-toggle-button>
    </mui-toggle-button-group>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class FormState {
  readonly readonly = signal(false);
  readonly control = new FormControl<Value>(null, { validators: Validators.required });
}

const positions = (el: HTMLElement) =>
  toggles(el).map((b) =>
    ['first', 'middle', 'last'].find((p) =>
      b.classList.contains(`MuiToggleButtonGroup-${p}Button`),
    ),
  );

describe('MuiToggleButtonGroup', () => {
  it('without exclusive, [(value)] is the array of selected values', async () => {
    const { el, host } = await renderHost(Multiple);
    button(el, 'italic').click();
    await flush();
    expect(host.formats()).toEqual(['bold', 'italic']);

    button(el, 'bold').click();
    await flush();
    expect(host.formats()).toEqual(['italic']);
  });

  it('gives the nested buttons their first / middle / last position, following @for', async () => {
    const { el, host, fixture } = await renderHost(Multiple);
    expect(positions(el)).toEqual(['first', 'middle', 'last']);

    host.available.set(['bold', 'underlined']);
    fixture.detectChanges();
    await flush();
    expect(positions(el)).toEqual(['first', 'last']);
  });

  it('refuses a change when the model is set back (enforce value set)', async () => {
    const { el, host } = await renderHost(Enforced);
    button(el, 'list').click();
    await flush();
    expect(host.view()).toBe('list');
    expect(button(el, 'list').getAttribute('aria-pressed')).toBe('true');

    button(el, 'grid').click();
    await flush();
    expect(host.view()).toBe('grid');
  });

  it('ignores clicks while read-only', async () => {
    const { el, host, fixture } = await renderHost(FormState);
    host.readonly.set(true);
    fixture.detectChanges();
    await flush();
    button(el, 'left').click();
    await flush();
    expect(host.control.value).toBeNull();
    expect(button(el, 'left').getAttribute('aria-pressed')).toBe('false');
  });

  it('is touched when focus leaves the group, not when it moves between its buttons', async () => {
    const { el, host } = await renderHost(FormState);
    button(el, 'left').focus();
    button(el, 'right').focus();
    await flush();
    expect(host.control.touched).toBe(false);

    button(el, 'right').blur();
    await flush();
    expect(host.control.touched).toBe(true);
  });

  it('marks the group aria-invalid when it shows an error', async () => {
    const { el, host } = await renderHost(FormState);
    const group = el.querySelector('.MuiToggleButtonGroup-root') as HTMLElement;
    expect(group.hasAttribute('aria-invalid')).toBe(false);
    host.control.markAsTouched();
    host.control.updateValueAndValidity();
    await flush();
    expect(group.getAttribute('aria-invalid')).toBe('true');
  });

  it('puts role="group" and the aria-label on the MUI root', async () => {
    const { el } = await renderHost(Multiple);
    const group = el.querySelector('.MuiToggleButtonGroup-root') as HTMLElement;
    expect(group.getAttribute('role')).toBe('group');
    expect(group.getAttribute('aria-label')).toBe('Formats');
  });
});
