import { mergeTextFieldSlot } from './text-field-slot';

type Slots = Record<string, unknown>;
const merge = (slots: Slots | undefined, state: Parameters<typeof mergeTextFieldSlot>[1]) =>
  mergeTextFieldSlot<Slots>(slots, state);

describe('mergeTextFieldSlot', () => {
  it('adds the form state to the textField slot and keeps the other slots', () => {
    const merged = merge(
      { day: { sx: 1 }, textField: { size: 'small' } },
      {
        error: true,
        helperText: 'Bad',
      },
    );
    expect(merged).toMatchObject({
      day: { sx: 1 },
      textField: { size: 'small', error: true, helperText: 'Bad' },
    });
  });

  it('lets the explicit props of the user win over the automatic ones', () => {
    const merged = merge(
      { textField: { error: false, helperText: 'Mine' } },
      {
        error: true,
        helperText: 'Auto',
      },
    );
    expect(merged['textField']).toMatchObject({ error: false, helperText: 'Mine' });
  });

  it('wraps a function slot and merges its result', () => {
    const merged = merge(
      { textField: () => ({ size: 'small' }) },
      {
        required: true,
      },
    );
    const slot = merged['textField'] as (owner: unknown) => Record<string, unknown>;
    expect(slot({})).toMatchObject({ size: 'small', required: true });
  });

  it('calls both blur handlers', () => {
    const own = vi.fn();
    const ours = vi.fn();
    const merged = merge({ textField: { onBlur: own } }, { onBlur: ours });
    (merged['textField'] as { onBlur: (e: unknown) => void }).onBlur('event');
    expect(own).toHaveBeenCalledWith('event');
    expect(ours).toHaveBeenCalledWith('event');
  });

  it('skips undefined automatic values', () => {
    const merged = merge(undefined, { error: undefined, helperText: undefined });
    expect(merged['textField']).toEqual({});
  });
});
