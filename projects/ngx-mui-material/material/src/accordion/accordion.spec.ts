import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { flush } from '../../../test/act';
import { renderHost } from '../../../test/render';
import { MuiAccordionActions } from '../accordion-actions/accordion-actions';
import { MuiAccordionDetails } from '../accordion-details/accordion-details';
import { MuiAccordionSummary } from '../accordion-summary/accordion-summary';
import { MuiAccordion } from './accordion';

@Component({
  imports: [MuiAccordion, MuiAccordionSummary, MuiAccordionDetails, MuiAccordionActions],
  template: `<mui-accordion
    id="acc"
    [(expanded)]="open"
    [disabled]="disabled()"
    [variant]="variant()"
  >
    <mui-accordion-summary>Title</mui-accordion-summary>
    <mui-accordion-details>Body</mui-accordion-details>
    @if (actions()) {
      <mui-accordion-actions>Actions</mui-accordion-actions>
    }
  </mui-accordion>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
  readonly disabled = signal(false);
  readonly variant = signal<'elevation' | 'outlined'>('elevation');
  readonly open = signal<boolean | undefined>(false);
  readonly actions = signal(false);
}

@Component({
  imports: [MuiAccordion, MuiAccordionSummary, MuiAccordionDetails],
  template: `<mui-accordion>
    <mui-accordion-summary>
      <ng-template #expandIcon><i class="icon">v</i></ng-template>
      Title
    </mui-accordion-summary>
    <mui-accordion-details>Body</mui-accordion-details>
  </mui-accordion>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Icon {}

@Component({
  imports: [MuiAccordion, MuiAccordionSummary, MuiAccordionDetails],
  template: `<mui-accordion id="outer" [expanded]="true">
    <mui-accordion-summary>Outer</mui-accordion-summary>
    <mui-accordion-details>
      <mui-accordion id="inner" [expanded]="true">
        <mui-accordion-summary>Inner</mui-accordion-summary>
        <mui-accordion-details>Inner body</mui-accordion-details>
      </mui-accordion>
    </mui-accordion-details>
  </mui-accordion>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Nested {}

describe('MuiAccordion', () => {
  it('keeps a nested accordion inside the details of the outer one', async () => {
    const { el } = await renderHost(Nested);
    const outer = el.querySelector('#outer')!;
    const own = [...outer.querySelectorAll('.MuiAccordionSummary-root')].filter(
      (summary) => !summary.closest('#inner'),
    );
    expect(own).toHaveLength(1);
    expect(
      outer.querySelector('.MuiAccordionDetails-root #inner .MuiAccordionSummary-root')
        ?.textContent,
    ).toBe('Inner');
    expect(el.querySelectorAll('.MuiAccordionSummary-root')).toHaveLength(2);
  });

  // MUI's Accordion reads its first child (the summary), so the contract helper, which renders it
  // empty, does not apply: the inputs are checked through a host with a summary.
  it('passes inputs to React and updates them in place', async () => {
    const { el, host } = await renderHost(Host);
    const root = el.querySelector('.MuiAccordion-root')!;
    host.disabled.set(true);
    host.variant.set('outlined');
    await flush();
    expect(el.querySelector('.MuiAccordion-root')).toBe(root);
    expect(root.classList.contains('Mui-disabled')).toBe(true);
    expect(root.classList.contains('MuiPaper-outlined')).toBe(true);
  });

  it('moves DOM attributes to the MUI element', async () => {
    const { el } = await renderHost(Host);
    expect(el.querySelector('.MuiAccordion-root')?.id).toBe('acc');
  });

  it('renders the summary first and the details in the region', async () => {
    const { el } = await renderHost(Host);
    const root = el.querySelector('.MuiAccordion-root')!;
    expect(root.firstElementChild?.textContent).toContain('Title');
    expect(root.querySelector('.MuiAccordionDetails-root')?.textContent).toBe('Body');
  });

  it('opens when the summary is clicked and updates [(expanded)]', async () => {
    const { el, host: instance } = await renderHost(Host);
    el.querySelector<HTMLElement>('.MuiAccordionSummary-root')!.click();
    await flush();
    expect(instance.open()).toBe(true);
    expect(el.querySelector('.Mui-expanded')).not.toBeNull();
  });

  it('opens from the model', async () => {
    const { el, host: instance } = await renderHost(Host);
    instance.open.set(true);
    await flush();
    expect(el.querySelector('.MuiAccordion-root.Mui-expanded')).not.toBeNull();
  });

  it('adds and removes the actions with @if', async () => {
    const { el, host: instance } = await renderHost(Host);
    instance.actions.set(true);
    await flush();
    expect(el.querySelector('.MuiAccordionActions-root')?.textContent).toBe('Actions');
    instance.actions.set(false);
    await flush();
    expect(el.querySelector('.MuiAccordionActions-root')).toBeNull();
  });

  it('renders the expandIcon template', async () => {
    const { el } = await renderHost(Icon);
    expect(el.querySelector('.MuiAccordionSummary-expandIconWrapper .icon')?.textContent).toBe('v');
  });
});

@Component({
  imports: [MuiAccordion, MuiAccordionSummary, MuiAccordionDetails],
  template: `<mui-accordion>
    <mui-accordion-summary>Title</mui-accordion-summary>
    <mui-accordion-details>Body</mui-accordion-details>
  </mui-accordion>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Unbound {}

describe('MuiAccordion without [(expanded)]', () => {
  it('opens and closes by clicks without a controlled/uncontrolled warning', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const { el } = await renderHost(Unbound);
    const summary = el.querySelector<HTMLElement>('.MuiAccordionSummary-root')!;
    summary.click();
    await flush();
    expect(el.querySelector('.MuiAccordion-root.Mui-expanded')).not.toBeNull();
    summary.click();
    await flush();
    expect(el.querySelector('.MuiAccordion-root.Mui-expanded')).toBeNull();
    expect(error.mock.calls.filter(([m]) => /controlled/.test(String(m)))).toEqual([]);
    error.mockRestore();
  });
});
