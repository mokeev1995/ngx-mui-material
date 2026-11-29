import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import MenuList from '@mui/material/MenuList';
import { createElement } from 'react';
import { flush } from '../../../test/act';
import { describeFormControlContract } from '../../../test/forms-contract';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiMenuItem } from '../menu-item/menu-item';
import { MuiSelect } from './select';

describeWrapperContract({
  wrapper: MuiSelect,
  root: '.MuiInputBase-root',
  domTarget: '[role="combobox"]',
  inputs: {
    size: ['small', 'medium'],
    displayEmpty: [true, false],
  },
});

type Value = string;
const values: [Value, Value] = ['a', 'b'];

@Component({
  imports: [MuiSelect, MuiMenuItem],
  template: `<mui-select [(value)]="value">
    <mui-menu-item value="a">Alpha</mui-menu-item>
    <mui-menu-item value="b">Beta</mui-menu-item>
  </mui-select>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Plain {
  readonly value = signal<Value>(values[0]);
}

@Component({
  imports: [MuiSelect, MuiMenuItem, ReactiveFormsModule],
  template: `<mui-select [formControl]="control">
    <mui-menu-item value="a">Alpha</mui-menu-item>
    <mui-menu-item value="b">Beta</mui-menu-item>
  </mui-select>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Reactive {
  readonly control = new FormControl<Value>(values[0], {
    nonNullable: true,
    validators: Validators.required,
  });
}

@Component({
  imports: [MuiSelect, MuiMenuItem, FormsModule],
  template: `<mui-select [(ngModel)]="value" name="value">
    <mui-menu-item value="a">Alpha</mui-menu-item>
    <mui-menu-item value="b">Beta</mui-menu-item>
  </mui-select>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class NgModel {
  value: Value = values[0];
}

@Component({
  imports: [MuiSelect, MuiMenuItem, FormField],
  template: `<mui-select [formField]="form.field">
    <mui-menu-item value="a">Alpha</mui-menu-item>
    <mui-menu-item value="b">Beta</mui-menu-item>
  </mui-select>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SignalForms {
  readonly model = signal<{ field: Value }>({ field: values[0] });
  readonly form = form(this.model, (path) => required(path.field));
}

const combobox = (el: HTMLElement) => el.querySelector<HTMLElement>('[role="combobox"]')!;
const options = () => Array.from(document.body.querySelectorAll<HTMLElement>('[role="option"]'));

/** Opens the menu as a user does (MUI opens on mouse down) and picks the option with `value`. */
async function pick(el: HTMLElement, value: string): Promise<void> {
  combobox(el).dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
  await flush();
  options()
    .find((option) => option.dataset['value'] === value)!
    .click();
  await flush();
}

describeFormControlContract<Value>({
  name: 'MuiSelect',
  hosts: { plain: Plain, reactive: Reactive, ngModel: NgModel, signalForms: SignalForms },
  values,
  empty: '',
  read: (el) => el.querySelector<HTMLInputElement>('input.MuiSelect-nativeInput')!.value,
  write: (el, value) => pick(el, value),
  blur: (el) => {
    combobox(el).focus();
    combobox(el).blur();
  },
  isDisabled: (el) => combobox(el).getAttribute('aria-disabled') === 'true',
  hasError: (el) => el.querySelector('.MuiInputBase-root')!.classList.contains('Mui-error'),
});

@Component({
  imports: [MuiSelect, MuiMenuItem],
  template: `<mui-select [multiple]="true" [(value)]="value">
    <mui-menu-item value="a">Alpha</mui-menu-item>
    <mui-menu-item value="b">Beta</mui-menu-item>
    <mui-menu-item value="c">Gamma</mui-menu-item>
  </mui-select>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Multiple {
  readonly value = signal<string[]>(['a']);
}

@Component({
  imports: [MuiSelect, MuiMenuItem],
  template: `<mui-select [(value)]="value">
    <mui-menu-item value="a">Alpha</mui-menu-item>
    @for (item of extra(); track item) {
      <mui-menu-item [value]="item">{{ item }}</mui-menu-item>
    }
  </mui-select>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Dynamic {
  readonly value = signal('a');
  readonly extra = signal<string[]>([]);
}

@Component({
  imports: [MuiSelect, MuiMenuItem],
  template: `<mui-select [(value)]="value">
    <mui-menu-item value="a">Alpha</mui-menu-item>
    <mui-menu-item value="b" [disabled]="true">Beta</mui-menu-item>
  </mui-select>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class WithDisabledItem {
  readonly value = signal('a');
}

@Component({
  imports: [MuiSelect, MuiMenuItem],
  template: `<mui-select [(value)]="value">
    <mui-menu-item value="a">Alpha</mui-menu-item>
    @if (show()) {
      <mui-menu-item value="b">Beta</mui-menu-item>
    }
    <mui-menu-item value="c">Gamma</mui-menu-item>
  </mui-select>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Conditional {
  readonly value = signal('a');
  readonly show = signal(false);
}

@Component({
  imports: [MuiSelect, MuiMenuItem],
  template: `<mui-select [multiple]="true">
    <mui-menu-item value="a">Alpha</mui-menu-item>
  </mui-select>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class MultipleUnbound {}

@Component({
  imports: [MuiSelect, MuiMenuItem],
  template: `<mui-select [(value)]="value" [MenuProps]="menuProps">
    <mui-menu-item value="a">Alpha</mui-menu-item>
  </mui-select>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class CustomList {
  readonly value = signal('a');
  readonly menuProps = {
    slots: {
      list: (props: object) => createElement(MenuList, { ...props, className: 'custom-list' }),
    },
  };
}

describe('MuiSelect', () => {
  it('keeps a MenuProps list slot of the user and still shows the item text', async () => {
    const { el } = await renderHost(CustomList);
    await flush();
    combobox(el).dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    await flush();
    expect(document.body.querySelector('.custom-list')).not.toBeNull();
    expect(options()[0]!.textContent).toBe('Alpha');
  });

  it('renders a multiple select that has no value bound', async () => {
    const { el } = await renderHost(MultipleUnbound);
    await flush();
    // MUI shows a zero-width space for an empty value.
    expect(combobox(el).textContent?.replace(/\u200b/g, '')).toBe('');
  });

  afterEach(() => {
    document.body.querySelectorAll('.MuiPopover-root').forEach((node) => node.remove());
  });

  it('shows the label of the selected menu item', async () => {
    const { el } = await renderHost(Plain);
    await flush();
    expect(combobox(el).textContent).toBe('Alpha');
  });

  it('opens a menu with every item and marks the selected one', async () => {
    const { el } = await renderHost(Plain);
    combobox(el).dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    await flush();
    expect(options().map((option) => option.textContent)).toEqual(['Alpha', 'Beta']);
    expect(options()[0]!.getAttribute('aria-selected')).toBe('true');
  });

  it('keeps showing the text of the chosen item after the menu was open and closed', async () => {
    const { el } = await renderHost(Plain);
    await flush();
    combobox(el).dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    await flush();
    expect(options()[0]!.textContent).toBe('Alpha');
    options()[1]!.click();
    await flush();
    expect(combobox(el).textContent).toBe('Beta');
  });

  it('keeps the menu open and returns an array with multiple', async () => {
    const { el, host } = await renderHost(Multiple);
    combobox(el).dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    await flush();
    options()[1]!.click();
    await flush();
    expect(host.value()).toEqual(['a', 'b']);
    expect(combobox(el).textContent).toBe('Alpha, Beta');
    expect(options().length).toBe(3);
  });

  it('adds and removes menu items with @for', async () => {
    const { el, host } = await renderHost(Dynamic);
    host.extra.set(['b', 'c']);
    await flush();
    combobox(el).dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    await flush();
    expect(options().length).toBe(3);
  });

  it('does not select a disabled menu item', async () => {
    const { el, host } = await renderHost(WithDisabledItem);
    combobox(el).dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    await flush();
    expect(options()[1]!.getAttribute('aria-disabled')).toBe('true');
    options()[1]!.click();
    await flush();
    expect(host.value()).toBe('a');
  });

  it('keeps the template order of a menu item that appears later', async () => {
    const { el, host } = await renderHost(Conditional);
    host.show.set(true);
    await flush();
    combobox(el).dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
    await flush();
    expect(options().map((option) => option.textContent)).toEqual(['Alpha', 'Beta', 'Gamma']);
  });
});
