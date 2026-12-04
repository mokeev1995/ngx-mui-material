import { NumberField } from '@base-ui/react/number-field';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import IconButton from '@mui/material/IconButton';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import SvgIcon from '@mui/material/SvgIcon';
import type { SxProps, Theme } from '@mui/material/styles';
import { createElement, useId, type ReactNode } from 'react';

/** `createElement` without the overloads: Base UI's render props are typed loosely. */
const h = createElement as (type: unknown, props?: unknown, ...children: ReactNode[]) => ReactNode;

/**
 * Props of {@link NumberFieldView}: the options of Base UI's `NumberField.Root` plus the look of a
 * Material UI field. The Angular wrapper has each one as an input. @internal
 */
export interface NumberFieldViewProps {
  readonly value?: number | null;
  readonly onValueChange?: (value: number | null) => void;
  readonly onValueCommitted?: (value: number | null) => void;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number | 'any';
  readonly smallStep?: number;
  readonly largeStep?: number;
  readonly snapOnStep?: boolean;
  readonly allowWheelScrub?: boolean;
  readonly allowOutOfRange?: boolean;
  readonly locale?: Intl.LocalesArgument;
  readonly format?: Intl.NumberFormatOptions;
  readonly disabled?: boolean;
  readonly readOnly?: boolean;
  readonly required?: boolean;
  readonly name?: string;
  readonly id?: string;
  readonly label?: ReactNode;
  readonly helperText?: ReactNode;
  readonly error?: boolean;
  readonly size?: 'small' | 'medium';
  readonly color?: 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';
  readonly fullWidth?: boolean;
  readonly placeholder?: string;
  readonly incrementLabel?: string;
  readonly decrementLabel?: string;
  readonly className?: string;
  readonly sx?: SxProps<Theme>;
  /** Called when the input loses focus. */
  readonly onTouch?: () => void;
  /** Attributes of the native `<input>`. */
  readonly inputProps?: Record<string, unknown>;
}

const arrow = (path: string) => h(SvgIcon, { fontSize: 'small' }, h('path', { d: path }));
const UP = 'M7 14l5-5 5 5z';
const DOWN = 'M7 10l5 5 5-5z';

/**
 * A number field in Material UI's look. Material UI has no such component: its page styles Base
 * UI's `NumberField` with `FormControl`, `OutlinedInput` and `IconButton`, and so does this one
 * (ADR 0012). @internal
 */
export function NumberFieldView(props: NumberFieldViewProps): ReactNode {
  const {
    label,
    helperText,
    error,
    size = 'medium',
    color,
    fullWidth,
    placeholder,
    incrementLabel = 'Increase',
    decrementLabel = 'Decrease',
    className,
    sx,
    onTouch,
    inputProps,
    id: idProp,
    onValueChange,
    onValueCommitted,
    ...root
  } = props;

  // The label, the input and the step buttons (`aria-controls`) all point at one id.
  const generatedId = useId();
  const id = idProp ?? generatedId;

  const stepButton = (part: unknown, name: string, path: string) =>
    h(part, {
      'aria-label': name,
      render: h(IconButton, { size: 'small', sx: { p: 0, borderRadius: 1 }, tabIndex: -1 }),
      children: arrow(path),
    });

  return h(NumberField.Root, {
    ...root,
    id,
    onValueChange: (value: number | null) => onValueChange?.(value),
    onValueCommitted: (value: number | null) => onValueCommitted?.(value),
    render: (rootProps: { ref: unknown; children: ReactNode }, state: { disabled: boolean }) =>
      h(
        FormControl,
        {
          ref: rootProps.ref,
          size,
          color,
          fullWidth,
          disabled: state.disabled,
          required: root.required,
          error,
          variant: 'outlined',
          className,
          sx,
        },
        rootProps.children,
      ),
    children: [
      label === undefined ? null : h(InputLabel, { key: 'label', htmlFor: id }, label),
      h(NumberField.Input, {
        key: 'input',
        id,
        render: (
          inputRenderProps: { ref: unknown } & Record<string, unknown>,
          state: { inputValue: string },
        ) =>
          h(OutlinedInput, {
            id,
            label,
            placeholder,
            inputRef: inputRenderProps.ref,
            value: state.inputValue,
            onBlur: (event: unknown) => {
              (inputRenderProps['onBlur'] as ((e: unknown) => void) | undefined)?.(event);
              onTouch?.();
            },
            onChange: inputRenderProps['onChange'],
            onKeyDown: inputRenderProps['onKeyDown'],
            onKeyUp: inputRenderProps['onKeyUp'],
            onFocus: inputRenderProps['onFocus'],
            sx: { pr: 0.5 },
            slotProps: { input: { ...inputRenderProps, ...inputProps } },
            endAdornment: h(
              'span',
              { style: { display: 'flex', flexDirection: 'column', height: '100%' } },
              stepButton(NumberField.Increment, incrementLabel, UP),
              stepButton(NumberField.Decrement, decrementLabel, DOWN),
            ),
          }),
      }),
      helperText === undefined ? null : h(FormHelperText, { key: 'helper' }, helperText),
    ],
  });
}
