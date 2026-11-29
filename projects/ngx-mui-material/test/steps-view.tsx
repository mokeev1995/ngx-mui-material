import { Children, cloneElement, isValidElement, type ReactNode } from 'react';

/** Test-only React parent that clones its children, as MUI `Tabs` and `Stepper` do. */
export interface StepViewProps {
  label?: string;
  index?: number;
  active?: boolean;
  onPick?: (index: number) => void;
  children?: ReactNode;
}

export function StepView({ label, index, active, onPick, children }: StepViewProps) {
  return (
    <li data-active={String(!!active)}>
      <button onClick={() => onPick?.(index ?? -1)}>
        {index}:{label}
      </button>
      {children}
    </li>
  );
}

export function StepsView({ children, active }: { children?: ReactNode; active?: number }) {
  return (
    <ol>
      {Children.map(children, (child, index) =>
        isValidElement<StepViewProps>(child)
          ? cloneElement(child, { index, active: index === active })
          : child,
      )}
    </ol>
  );
}
